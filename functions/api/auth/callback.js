import {
  OAUTH_STATE_COOKIE,
  SESSION_COOKIE,
  SESSION_TTL_SEC,
  clearCookie,
  isAccountOldEnough,
  makeCookie,
  parseCookies,
  signToken,
} from "../_lib.js";

function redirectHome(origin, status, extraCookies = []) {
  const headers = new Headers({
    Location: `${origin}/?auth=${encodeURIComponent(status)}`,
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
  const wipeState = clearCookie(OAUTH_STATE_COOKIE, "/api/auth");

  if (!code || !state || !expectedState || state !== expectedState) {
    return redirectHome(origin, "state_mismatch", [wipeState]);
  }
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET || !env.SESSION_SECRET) {
    return redirectHome(origin, "not_configured", [wipeState]);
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
      return redirectHome(origin, "token_error", [wipeState]);
    }

    const userRes = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "kvcache-ai-oauth/1.0 (+https://kvcache-ai.com)",
      },
    });
    if (!userRes.ok) {
      return redirectHome(origin, "user_error", [wipeState]);
    }
    const ghUser = await userRes.json();
    if (!ghUser?.id || !ghUser?.login) {
      return redirectHome(origin, "user_error", [wipeState]);
    }

    const nowSec = Math.floor(Date.now() / 1000);
    const sessionToken = await signToken(
      {
        id: String(ghUser.id),
        login: String(ghUser.login),
        avatarUrl: typeof ghUser.avatar_url === "string" ? ghUser.avatar_url : "",
        oldEnough: isAccountOldEnough(ghUser.created_at),
        iat: nowSec,
        exp: nowSec + SESSION_TTL_SEC,
      },
      env.SESSION_SECRET
    );

    return redirectHome(origin, "ok", [
      wipeState,
      makeCookie(SESSION_COOKIE, sessionToken, SESSION_TTL_SEC, "/"),
    ]);
  } catch {
    return redirectHome(origin, "error", [wipeState]);
  }
}
