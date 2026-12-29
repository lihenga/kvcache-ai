const SESSION_COOKIE = "kvai_session";
const OAUTH_STATE_COOKIE = "kvai_oauth_state";
const AFTER_AUTH_COOKIE = "kvai_after_auth";
const SESSION_TTL_SEC = 7 * 24 * 3600;
const MIN_ACCOUNT_AGE_DAYS = 7;
export const STAR_REPO = "lihenga/kvcache-ai";

export const ALLOWED_ORIGINS = new Set([
  "https://kvcache-ai.com",
  "https://kvcache-ai.pages.dev",
]);

function b64urlEncode(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function b64urlDecode(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function signToken(payloadObj, secret) {
  const enc = new TextEncoder();
  const payload = b64urlEncode(enc.encode(JSON.stringify(payloadObj)));
  const key = await importHmacKey(secret);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(payload)));
  return `${payload}.${b64urlEncode(sig)}`;
}

async function importAesKey(secret) {
  const enc = new TextEncoder();
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(`kvai-gh-token:${secret}`));
  return crypto.subtle.importKey("raw", digest, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
}

export async function storeGithubToken(env, userId, token) {
  if (!env.KVCACHE_KV || !env.SESSION_SECRET || !userId || !token) return false;
  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);
  const key = await importAesKey(env.SESSION_SECRET);
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(token))
  );
  const packed = `${b64urlEncode(iv)}.${b64urlEncode(cipher)}`;
  await env.KVCACHE_KV.put(`gh_token:u:${userId}`, packed, { expirationTtl: SESSION_TTL_SEC });
  return true;
}

export async function loadGithubToken(env, userId) {
  if (!env.KVCACHE_KV || !env.SESSION_SECRET || !userId) return null;
  const packed = await env.KVCACHE_KV.get(`gh_token:u:${userId}`);
  if (!packed || typeof packed !== "string") return null;
  const dot = packed.indexOf(".");
  if (dot <= 0) return null;
  try {
    const iv = b64urlDecode(packed.slice(0, dot));
    const cipher = b64urlDecode(packed.slice(dot + 1));
    const key = await importAesKey(env.SESSION_SECRET);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipher);
    return new TextDecoder().decode(plain);
  } catch {
    return null;
  }
}

export async function deleteGithubToken(env, userId) {
  if (!env.KVCACHE_KV || !userId) return;
  try {
    await env.KVCACHE_KV.delete(`gh_token:u:${userId}`);
  } catch {}
}

export async function verifyToken(token, secret) {
  if (!token || !secret || typeof token !== "string") return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const payload = token.slice(0, dot);
  const sigStr = token.slice(dot + 1);
  try {
    const key = await importHmacKey(secret);
    const ok = await crypto.subtle.verify(
      "HMAC",
      key,
      b64urlDecode(sigStr),
      new TextEncoder().encode(payload)
    );
    if (!ok) return null;
    const data = JSON.parse(new TextDecoder().decode(b64urlDecode(payload)));
    if (!data || typeof data.exp !== "number" || data.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

export function makeCookie(name, value, maxAgeSec, path = "/") {
  return `${name}=${encodeURIComponent(value)}; HttpOnly; Secure; SameSite=Lax; Path=${path}; Max-Age=${maxAgeSec}`;
}

export function clearCookie(name, path = "/") {
  return `${name}=; HttpOnly; Secure; SameSite=Lax; Path=${path}; Max-Age=0`;
}

export function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export function getAdminLogins(env) {
  const raw = env.ADMIN_GITHUB_LOGIN || "lihenga";
  return new Set(
    raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );
}

export function isAccountOldEnough(createdAtIso) {
  if (!createdAtIso) return false;
  const created = Date.parse(createdAtIso);
  if (!Number.isFinite(created)) return false;
  return Date.now() - created >= MIN_ACCOUNT_AGE_DAYS * 86400 * 1000;
}

export function getLimits(env, user) {
  const userLimit = user?.isAdmin
    ? Number(env.ADMIN_DAILY_LIMIT || 100)
    : Number(env.USER_DAILY_LIMIT || 15);
  const globalLimit = Number(env.GLOBAL_DAILY_LIMIT || 300);
  return { userLimit, globalLimit };
}

export async function readQuota(env, user) {
  const { userLimit, globalLimit } = getLimits(env, user);
  const day = new Date().toISOString().slice(0, 10);
  if (!env.KVCACHE_KV) {
    return { used: 0, limit: userLimit, globalUsed: 0, globalLimit, day, kvReady: false };
  }
  const [uRaw, gRaw] = await Promise.all([
    env.KVCACHE_KV.get(`quota:u:${user.id}:${day}`),
    env.KVCACHE_KV.get(`quota:g:${day}`),
  ]);
  return {
    used: Number(uRaw || 0),
    limit: userLimit,
    globalUsed: Number(gRaw || 0),
    globalLimit,
    day,
    kvReady: true,
  };
}

export function checkSameOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true; // non-CORS same-origin requests may omit Origin
  if (ALLOWED_ORIGINS.has(origin)) return true;
  try {
    return new URL(request.url).origin === origin;
  } catch {
    return false;
  }
}

export async function getSessionUser(request, env) {
  if (!env.SESSION_SECRET) return null;
  const cookies = parseCookies(request.headers.get("Cookie"));
  const raw = cookies[SESSION_COOKIE];
  if (!raw) return null;
  const data = await verifyToken(raw, env.SESSION_SECRET);
  if (!data || !data.id || !data.login) return null;
  const admins = getAdminLogins(env);
  const isAdmin = admins.has(String(data.login).toLowerCase());
  const chatAllowed = isAdmin || Boolean(data.oldEnough);
  return {
    id: String(data.id),
    login: String(data.login),
    avatarUrl: String(data.avatarUrl || ""),
    isAdmin,
    chatAllowed,
    canStar: Boolean(data.canStar),
  };
}

export function randomState() {
  const buf = new Uint8Array(24);
  crypto.getRandomValues(buf);
  return b64urlEncode(buf);
}

export { SESSION_COOKIE, OAUTH_STATE_COOKIE, AFTER_AUTH_COOKIE, SESSION_TTL_SEC };
