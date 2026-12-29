import {
  SESSION_COOKIE,
  checkSameOrigin,
  clearCookie,
  deleteGithubToken,
  getSessionUser,
  jsonResponse,
} from "../_lib.js";

export async function onRequestPost({ request, env }) {
  if (!checkSameOrigin(request)) {
    return jsonResponse({ error: "Forbidden origin" }, 403);
  }
  const user = await getSessionUser(request, env);
  if (user) {
    await deleteGithubToken(env, user.id);
  }
  return jsonResponse({ ok: true }, 200, {
    "Set-Cookie": clearCookie(SESSION_COOKIE, "/"),
  });
}
