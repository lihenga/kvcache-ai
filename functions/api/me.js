import { getSessionUser, jsonResponse, readQuota } from "./_lib.js";

export async function onRequestGet({ request, env }) {
  const configured = Boolean(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET && env.SESSION_SECRET);
  if (!configured) {
    return jsonResponse({ authenticated: false, oauthEnabled: false, chatEnabled: false });
  }
  const user = await getSessionUser(request, env);
  if (!user) {
    return jsonResponse({
      authenticated: false,
      oauthEnabled: true,
      chatEnabled: Boolean(env.LLM_API_KEY && env.LLM_BASE_URL),
    });
  }
  const quota = await readQuota(env, user);
  return jsonResponse({
    authenticated: true,
    oauthEnabled: true,
    chatEnabled: Boolean(env.LLM_API_KEY && env.LLM_BASE_URL && quota.kvReady),
    user,
    quota: {
      used: quota.used,
      limit: quota.limit,
      globalUsed: quota.globalUsed,
      globalLimit: quota.globalLimit,
    },
  });
}
