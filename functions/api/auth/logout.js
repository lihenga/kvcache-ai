import { SESSION_COOKIE, checkSameOrigin, clearCookie, jsonResponse } from "../_lib.js";

export async function onRequestPost({ request }) {
  if (!checkSameOrigin(request)) {
    return jsonResponse({ error: "Forbidden origin" }, 403);
  }
  return jsonResponse({ ok: true }, 200, {
    "Set-Cookie": clearCookie(SESSION_COOKIE, "/"),
  });
}
