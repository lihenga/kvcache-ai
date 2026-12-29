import { OAUTH_STATE_COOKIE, makeCookie, randomState, jsonResponse } from "../_lib.js";

export async function onRequestGet({ request, env }) {
  if (!env.GITHUB_CLIENT_ID || !env.SESSION_SECRET) {
    return jsonResponse({ error: "GitHub OAuth is not configured yet." }, 503);
  }
  const url = new URL(request.url);
  const redirectUri = `${url.origin}/api/auth/callback`;
  const state = randomState();

  const authUrl = new URL("https://github.com/login/oauth/authorize");
  authUrl.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("scope", "read:user");
  authUrl.searchParams.set("state", state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl.toString(),
      "Set-Cookie": makeCookie(OAUTH_STATE_COOKIE, state, 600, "/api/auth"),
      "Cache-Control": "no-store",
    },
  });
}
