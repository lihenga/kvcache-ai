import {
  STAR_REPO,
  checkSameOrigin,
  getSessionUser,
  jsonResponse,
  loadGithubToken,
} from "./_lib.js";

const UA = "kvcache-ai-star/1.0 (+https://kvcache-ai.com)";
const COUNT_CACHE_KEY = "star:count";
const COUNT_TTL_SEC = 60;

async function fetchLiveStarCount(env, token = null, bypassCache = false) {
  if (!bypassCache && env.KVCACHE_KV) {
    try {
      const cached = await env.KVCACHE_KV.get(COUNT_CACHE_KEY);
      if (cached !== null && cached !== undefined) {
        const parsed = Number(cached);
        if (Number.isFinite(parsed) && parsed >= 0) return parsed;
      }
    } catch {}
  }

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": UA,
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`https://api.github.com/repos/${STAR_REPO}`, { headers });
  if (!res.ok) return null;
  const data = await res.json();
  const count = typeof data?.stargazers_count === "number" ? data.stargazers_count : null;
  if (count !== null && env.KVCACHE_KV) {
    try {
      await env.KVCACHE_KV.put(COUNT_CACHE_KEY, String(count), { expirationTtl: COUNT_TTL_SEC });
    } catch {}
  }
  return count;
}

async function checkIsStarred(token) {
  const res = await fetch(`https://api.github.com/user/starred/${STAR_REPO}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "User-Agent": UA,
    },
  });
  if (res.status === 204) return { ok: true, starred: true };
  if (res.status === 404) return { ok: true, starred: false };
  if (res.status === 401 || res.status === 403) return { ok: false, needsReauth: true };
  return { ok: false, needsReauth: false };
}

export async function onRequestGet({ request, env }) {
  const user = await getSessionUser(request, env);
  let token = null;
  let starred = false;
  let canStar = false;
  let needsReauth = false;

  if (user) {
    if (user.canStar) {
      token = await loadGithubToken(env, user.id);
      if (token) {
        canStar = true;
        try {
          const status = await checkIsStarred(token);
          if (status.ok) {
            starred = status.starred;
          } else if (status.needsReauth) {
            needsReauth = true;
            canStar = false;
          }
        } catch {}
      } else {
        needsReauth = true;
      }
    } else {
      needsReauth = true;
    }
  }

  let count = null;
  try {
    count = await fetchLiveStarCount(env, token, false);
  } catch {}

  return jsonResponse({
    repo: STAR_REPO,
    count,
    authenticated: Boolean(user),
    starred,
    canStar,
    needsReauth,
  });
}

export async function onRequestPost({ request, env }) {
  if (!checkSameOrigin(request)) {
    return jsonResponse({ error: "Forbidden origin." }, 403);
  }
  const user = await getSessionUser(request, env);
  if (!user) {
    return jsonResponse({ error: "auth_required", loginUrl: "/api/auth/login?intent=star" }, 401);
  }
  if (!user.canStar) {
    return jsonResponse({ error: "reauth_required", loginUrl: "/api/auth/login?intent=star" }, 403);
  }
  const token = await loadGithubToken(env, user.id);
  if (!token) {
    return jsonResponse({ error: "reauth_required", loginUrl: "/api/auth/login?intent=star" }, 403);
  }

  let action = "toggle";
  try {
    const body = await request.json();
    if (body?.action === "star" || body?.action === "unstar" || body?.action === "toggle") {
      action = body.action;
    }
  } catch {}

  let targetStarred = true;
  try {
    if (action === "unstar") {
      targetStarred = false;
    } else if (action === "star") {
      targetStarred = true;
    } else {
      const cur = await checkIsStarred(token);
      if (!cur.ok && cur.needsReauth) {
        return jsonResponse({ error: "reauth_required", loginUrl: "/api/auth/login?intent=star" }, 403);
      }
      targetStarred = !(cur.ok && cur.starred);
    }

    const mutRes = await fetch(`https://api.github.com/user/starred/${STAR_REPO}`, {
      method: targetStarred ? "PUT" : "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": UA,
        "Content-Length": "0",
      },
    });
    if (mutRes.status === 401 || mutRes.status === 403) {
      return jsonResponse({ error: "reauth_required", loginUrl: "/api/auth/login?intent=star" }, 403);
    }
    if (!mutRes.ok && mutRes.status !== 204) {
      return jsonResponse({ error: "GitHub API rejected star request." }, 502);
    }

    // Refresh real star count from GitHub immediately
    const count = await fetchLiveStarCount(env, token, true);
    return jsonResponse({
      ok: true,
      repo: STAR_REPO,
      starred: targetStarred,
      count,
    });
  } catch {
    return jsonResponse({ error: "Failed to contact GitHub API." }, 502);
  }
}
