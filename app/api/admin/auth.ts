import { env } from "cloudflare:workers";

const COOKIE_NAME = "kz_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
const LOCAL_FALLBACK_PASSWORD = "KatalinZsombor2027";

function getAdminPassword(request: Request) {
  const configuredPassword = (
    env as unknown as { ADMIN_PASSWORD?: string }
  ).ADMIN_PASSWORD?.trim();

  if (configuredPassword) {
    return configuredPassword;
  }

  const hostname = new URL(request.url).hostname;
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return LOCAL_FALLBACK_PASSWORD;
  }

  return null;
}

function encodeBase64Url(bytes: ArrayBuffer) {
  const binary = String.fromCharCode(...new Uint8Array(bytes));
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

function parseCookies(request: Request) {
  return Object.fromEntries(
    (request.headers.get("cookie") ?? "")
      .split(";")
      .map((cookie) => cookie.trim())
      .filter(Boolean)
      .map((cookie) => {
        const separatorIndex = cookie.indexOf("=");
        if (separatorIndex === -1) {
          return [cookie, ""];
        }

        return [
          cookie.slice(0, separatorIndex),
          decodeURIComponent(cookie.slice(separatorIndex + 1)),
        ];
      })
  );
}

async function signSession(issuedAt: number, password: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`kz-admin:${issuedAt}`)
  );

  return encodeBase64Url(signature);
}

function timingSafeEqual(left: string, right: string) {
  if (left.length !== right.length) {
    return false;
  }

  let result = 0;
  for (let index = 0; index < left.length; index += 1) {
    result |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }

  return result === 0;
}

export async function createAdminSessionCookie(request: Request, password: string) {
  const adminPassword = getAdminPassword(request);
  if (!adminPassword || !timingSafeEqual(password, adminPassword)) {
    return null;
  }

  const issuedAt = Date.now();
  const signature = await signSession(issuedAt, adminPassword);
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";

  return `${COOKIE_NAME}=${encodeURIComponent(`${issuedAt}.${signature}`)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_MAX_AGE_SECONDS}${secure}`;
}

export function clearAdminSessionCookie(request: Request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}

export async function isAdminAuthenticated(request: Request) {
  const adminPassword = getAdminPassword(request);
  if (!adminPassword) {
    return false;
  }

  const cookie = parseCookies(request)[COOKIE_NAME];
  if (!cookie) {
    return false;
  }

  const [issuedAtValue, signature] = cookie.split(".");
  const issuedAt = Number(issuedAtValue);
  if (!issuedAt || !signature) {
    return false;
  }

  const sessionAge = Date.now() - issuedAt;
  if (sessionAge < 0 || sessionAge > SESSION_MAX_AGE_SECONDS * 1000) {
    return false;
  }

  const expectedSignature = await signSession(issuedAt, adminPassword);
  return timingSafeEqual(signature, expectedSignature);
}
