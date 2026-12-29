import {
  AFTER_AUTH_COOKIE,
  OAUTH_STATE_COOKIE,
  SESSION_COOKIE,
  SESSION_TTL_SEC,
  STAR_REPO,
  clearCookie,
  isAccountOldEnough,
  makeCookie,
  parseCookies,
  signToken,
  storeGithubToken,
} from "../_lib.js";

function redirectHome(origin, status, extraCookies = [], extraQuery = "") {
  const headers = new Headers({
    Location: `${origin}/?auth=${encodeURIComponent(status)}${extraQuery}`,
    "Cache-Control": "no-store",
  });
  for (const c of extraCookies) headers.append("Set-Cookie", c);
  return new Response(null, { status: 302, headers });
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const origin = url.origin;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookies = parseCookies(request.headers.get("Cookie"));
  const expectedState = cookies[OAUTH_STATE_COOKIE];
  const afterAuth = cookies[AFTER_AUTH_COOKIE];
  const wipeState = clearCookie(OAUTH_STATE_COOKIE, "/api/auth");
  const wipeAfter = clearCookie(AFTER_AUTH_COOKIE, "/api/auth");

  if (!code || !state || !expectedState || state !== expectedState) {
    return redirectHome(origin, "state_mismatch", [wipeState, wipeAfter]);
  }
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET || !env.SESSION_SECRET) {
    return redirectHome(origin, "not_configured", [wipeState, wipeAfter]);
  }

  try {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${origin}/api/auth/callback`,
      }),
    });
    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      return redirectHome(origin, "token_error", [wipeState, wipeAfter]);
    }

    const grantedScopes = new Set(
      String(tokenData.scope || "")
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean)
    );
    const canStar = grantedScopes.has("public_repo") || grantedScopes.has("repo");

    const userRes = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "kvcache-ai-oauth/1.0 (+https://kvcache-ai.com)",
      },
    });
    if (!userRes.ok) {
      return redirectHome(origin, "user_error", [wipeState, wipeAfter]);
    }
    const ghUser = await userRes.json();
    if (!ghUser?.id || !ghUser?.login) {
      return redirectHome(origin, "user_error", [wipeState, wipeAfter]);
    }

    if (canStar) {
      await storeGithubToken(env, String(ghUser.id), tokenData.access_token);
    }

    let extraQuery = "";
    if (afterAuth === "star" && canStar) {
      try {
        const starRes = await fetch(`https://api.github.com/user/starred/${STAR_REPO}`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
            Accept: "application/vnd.github+json",
            "User-Agent": "kvcache-ai-oauth/1.0 (+https://kvcache-ai.com)",
            "Content-Length": "0",
          },
        });
        if (starRes.ok || starRes.status === 204) {
          extraQuery = "&starred=1";
          if (env.KVCACHE_KV) await env.KVCACHE_KV.delete("star:count");
        }
      } catch {}
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const sessionToken = await signToken(
      {
        id: String(ghUser.id),
        login: String(ghUser.login),
        avatarUrl: typeof ghUser.avatar_url === "string" ? ghUser.avatar_url : "",
        oldEnough: isAccountOldEnough(ghUser.created_at),
        canStar,
        iat: nowSec,
        exp: nowSec + SESSION_TTL_SEC,
      },
      env.SESSION_SECRET
    );

    return redirectHome(origin, "ok", [
      wipeState,
      wipeAfter,
      makeCookie(SESSION_COOKIE, sessionToken, SESSION_TTL_SEC, "/"),
    ], extraQuery);
  } catch {
    return redirectHome(origin, "error", [wipeState, wipeAfter]);
  }
}
