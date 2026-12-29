import { AFTER_AUTH_COOKIE, OAUTH_STATE_COOKIE, makeCookie, randomState, jsonResponse } from "../_lib.js";

export async function onRequestGet({ request, env }) {
  if (!env.GITHUB_CLIENT_ID || !env.SESSION_SECRET) {
    return jsonResponse({ error: "GitHub OAuth is not configured yet." }, 503);
  }
  const url = new URL(request.url);
  const redirectUri = `${url.origin}/api/auth/callback`;
  const state = randomState();
  const intent = url.searchParams.get("intent") === "star" ? "star" : "";

  const authUrl = new URL("https://github.com/login/oauth/authorize");
  authUrl.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("scope", "read:user public_repo");
  authUrl.searchParams.set("state", state);

  const headers = new Headers({
    Location: authUrl.toString(),
    "Cache-Control": "no-store",
  });
  headers.append("Set-Cookie", makeCookie(OAUTH_STATE_COOKIE, state, 600, "/api/auth"));
  if (intent === "star") {
    headers.append("Set-Cookie", makeCookie(AFTER_AUTH_COOKIE, "star", 600, "/api/auth"));
  }

  return new Response(null, { status: 302, headers });
}
