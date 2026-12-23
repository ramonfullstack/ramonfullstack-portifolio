const COOKIE = "ramon_admin";
export const ADMIN_COOKIE = COOKIE;
export const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7;

type SessionPayload = { sub: "ramon"; exp: number };

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/u, "");
}

function base64UrlToBytes(value: string): Uint8Array {
  const padded =
    value.replaceAll("-", "+").replaceAll("_", "/") +
    "=".repeat((4 - (value.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1)
    bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1)
    diff |= (a[index] ?? 0) ^ (b[index] ?? 0);
  return diff === 0;
}

async function hmac(secret: string, value: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return new Uint8Array(
    await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)),
  );
}

async function sha256(value: string): Promise<Uint8Array> {
  return new Uint8Array(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)),
  );
}

export async function passwordsMatch(
  input: string,
  expected: string,
): Promise<boolean> {
  const [left, right] = await Promise.all([sha256(input), sha256(expected)]);
  return timingSafeEqual(left, right);
}

export async function createSessionToken(
  secret: string,
  now = Date.now(),
): Promise<string> {
  const body = bytesToBase64Url(
    new TextEncoder().encode(
      JSON.stringify({
        sub: "ramon",
        exp: now + SESSION_MAX_AGE_SEC * 1000,
      } satisfies SessionPayload),
    ),
  );
  const signature = bytesToBase64Url(await hmac(secret, body));
  return `${body}.${signature}`;
}

export async function verifySessionToken(
  token: string,
  secret: string,
  now = Date.now(),
): Promise<boolean> {
  const [body, signature, extra] = token.split(".");
  if (!body || !signature || extra !== undefined) return false;
  const expected = await hmac(secret, body);
  let provided: Uint8Array;
  try {
    provided = base64UrlToBytes(signature);
  } catch {
    return false;
  }
  if (!timingSafeEqual(provided, expected)) return false;
  try {
    const payload = JSON.parse(
      new TextDecoder().decode(base64UrlToBytes(body)),
    ) as Partial<SessionPayload>;
    return (
      payload.sub === "ramon" &&
      typeof payload.exp === "number" &&
      payload.exp > now
    );
  } catch {
    return false;
  }
}

export function readCookie(
  header: string | null,
  name = COOKIE,
): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const separator = part.indexOf("=");
    if (separator === -1) continue;
    if (part.slice(0, separator).trim() !== name) continue;
    return decodeURIComponent(part.slice(separator + 1).trim());
  }
  return undefined;
}

export function isHttps(request: Request): boolean {
  const forwarded = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  if (forwarded) return forwarded === "https";
  return new URL(request.url).protocol === "https:";
}

export function sessionCookie(
  token: string,
  request: Request,
  maxAge = SESSION_MAX_AGE_SEC,
): string {
  const parts = [
    `${COOKIE}=${token}`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    `Max-Age=${maxAge}`,
  ];
  if (isHttps(request)) parts.push("Secure");
  return parts.join("; ");
}

export function clearSessionCookie(request: Request): string {
  return sessionCookie("", request, 0);
}

/** Rejects cross-site writes. Missing Origin is allowed so local curl still works. */
export function isCrossSite(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none")
    return true;
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}
