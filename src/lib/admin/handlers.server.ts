import {
  readAdminEnv,
  sessionConfigError,
  type AdminEnv,
} from "@/lib/admin/env";
import {
  clearSessionCookie,
  createSessionToken,
  isCrossSite,
  passwordsMatch,
  readCookie,
  sessionCookie,
  verifySessionToken,
} from "@/lib/admin/session";
import { cases } from "@/lib/site/cases";
import {
  loadEditableContent,
  saveSiteContent,
} from "@/lib/site/content-store.server";
import {
  ContentError,
  parseSiteContent,
  type SiteContent,
} from "@/lib/site/site-content";

type Bucket = { count: number; resetAt: number };
const attempts = new Map<string, Bucket>();

function json(
  body: unknown,
  status = 200,
  extra?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extra,
    },
  });
}

function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  );
}

function tooMany(request: Request): boolean {
  const bucket = attempts.get(clientIp(request));
  return Boolean(bucket && bucket.resetAt > Date.now() && bucket.count >= 8);
}

function recordFailure(request: Request): void {
  const ip = clientIp(request);
  const now = Date.now();
  const bucket = attempts.get(ip);
  if (!bucket || bucket.resetAt < now)
    attempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
  else bucket.count += 1;
}

async function authenticated(
  request: Request,
  env: AdminEnv,
): Promise<boolean> {
  if (sessionConfigError(env) || !env.sessionSecret) return false;
  const token = readCookie(request.headers.get("cookie"));
  if (!token) return false;
  return verifySessionToken(token, env.sessionSecret);
}

function knownSlugs(): Set<string> {
  return new Set(cases.map((item) => item.slug));
}

export async function handleLogin(
  request: Request,
  env: AdminEnv = readAdminEnv(),
): Promise<Response> {
  if (isCrossSite(request))
    return json({ error: "Origem não permitida." }, 403);
  const misconfigured = sessionConfigError(env);
  if (misconfigured || !env.password || !env.sessionSecret) {
    return json(
      { error: misconfigured ?? "O admin ainda não foi configurado." },
      503,
    );
  }
  if (tooMany(request))
    return json({ error: "Muitas tentativas. Espere alguns minutos." }, 429);

  let password = "";
  try {
    const raw = await request.text();
    if (raw.length > 4_000)
      return json({ error: "Requisição grande demais." }, 413);
    const body = JSON.parse(raw) as { password?: unknown };
    if (typeof body.password === "string") password = body.password;
  } catch {
    return json({ error: "Informe a senha." }, 400);
  }

  if (!(await passwordsMatch(password, env.password))) {
    recordFailure(request);
    return json({ error: "Senha incorreta." }, 401);
  }
  attempts.delete(clientIp(request));
  const token = await createSessionToken(env.sessionSecret);
  return json({ ok: true }, 200, {
    "set-cookie": sessionCookie(token, request),
  });
}

export async function handleLogout(request: Request): Promise<Response> {
  if (isCrossSite(request))
    return json({ error: "Origem não permitida." }, 403);
  return json({ ok: true }, 200, { "set-cookie": clearSessionCookie(request) });
}

export async function handleSession(
  request: Request,
  env: AdminEnv = readAdminEnv(),
): Promise<Response> {
  return json({ authenticated: await authenticated(request, env) });
}

export async function handleGetContent(
  request: Request,
  env: AdminEnv = readAdminEnv(),
): Promise<Response> {
  if (!(await authenticated(request, env)))
    return json({ error: "Faça login de novo." }, 401);
  try {
    const content = await loadEditableContent(env);
    return json({ content });
  } catch (error) {
    console.error(error);
    return json({ error: "Não foi possível ler o conteúdo do site." }, 500);
  }
}

export async function handlePutContent(
  request: Request,
  env: AdminEnv = readAdminEnv(),
  deps?: { filePath?: string },
): Promise<Response> {
  if (isCrossSite(request))
    return json({ error: "Origem não permitida." }, 403);
  if (!(await authenticated(request, env)))
    return json({ error: "Faça login de novo." }, 401);

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 1_500_000)
      return json({ error: "Conteúdo grande demais." }, 413);
    body = JSON.parse(raw) as unknown;
  } catch {
    return json({ error: "JSON inválido." }, 400);
  }

  let content: SiteContent;
  try {
    content = parseSiteContent(body, knownSlugs());
  } catch (error) {
    return json(
      {
        error:
          error instanceof ContentError ? error.message : "Conteúdo inválido.",
      },
      400,
    );
  }

  try {
    const result = await saveSiteContent(content, env, deps);
    if (!result.ok) return json({ error: result.error }, result.status);
    return json(result);
  } catch (error) {
    console.error(error);
    return json({ error: "Não foi possível salvar o conteúdo." }, 500);
  }
}
