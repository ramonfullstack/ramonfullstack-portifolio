import { webcrypto } from "node:crypto";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { readAdminEnv, type AdminEnv } from "@/lib/admin/env";
import {
  handleGetContent,
  handleLogin,
  handlePutContent,
  handleSession,
} from "@/lib/admin/handlers.server";
import { verifySessionToken } from "@/lib/admin/session";
import { commitSiteJson } from "@/lib/site/content-store.server";
import {
  parseSiteContent,
  serializeSiteContent,
  siteContent,
} from "@/lib/site/site-content";

if (!globalThis.crypto?.subtle) {
  Object.defineProperty(globalThis, "crypto", { value: webcrypto });
}

const env: AdminEnv = {
  ...readAdminEnv(),
  password: "correct horse battery staple",
  sessionSecret: "session-secret-value",
  githubToken: undefined,
  production: false,
  vercel: false,
};

function loginRequest(
  password: string,
  url = "http://localhost/api/admin/login",
): Request {
  return new Request(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: new URL(url).origin,
      host: new URL(url).host,
    },
    body: JSON.stringify({ password }),
  });
}

describe("admin session", () => {
  it("sets an httpOnly cookie for the right password and rejects the wrong one", async () => {
    const ok = await handleLogin(loginRequest(env.password ?? ""), env);
    expect(ok.status).toBe(200);
    const cookie = ok.headers.get("set-cookie") ?? "";
    expect(cookie).toMatch(/ramon_admin=/);
    expect(cookie).toMatch(/HttpOnly/);
    expect(cookie).not.toMatch(/Secure/);
    const token = /ramon_admin=([^;]+)/.exec(cookie)?.[1] ?? "";
    expect(await verifySessionToken(token, env.sessionSecret ?? "")).toBe(true);

    const session = await handleSession(
      new Request("http://localhost/api/admin/session", {
        headers: { cookie },
      }),
      env,
    );
    expect(await session.json()).toEqual({ authenticated: true });

    const denied = await handleLogin(loginRequest("nope"), env);
    expect(denied.status).toBe(401);
    expect(denied.headers.get("set-cookie")).toBeNull();
  });

  it("marks the cookie Secure on https and blocks a cross-site login", async () => {
    const secure = await handleLogin(
      loginRequest(
        env.password ?? "",
        "https://ramonfullstack-portifolio.vercel.app/api/admin/login",
      ),
      env,
    );
    expect(secure.headers.get("set-cookie")).toMatch(/Secure/);

    const cross = await handleLogin(
      new Request("http://localhost/api/admin/login", {
        method: "POST",
        headers: {
          origin: "https://evil.example",
          host: "localhost",
          "content-type": "application/json",
        },
        body: JSON.stringify({ password: env.password }),
      }),
      env,
    );
    expect(cross.status).toBe(403);
  });

  it("refuses content without a session and writes the JSON file when signed in", async () => {
    const anonymous = await handleGetContent(
      new Request("http://localhost/api/admin/content"),
      env,
    );
    expect(anonymous.status).toBe(401);

    const login = await handleLogin(loginRequest(env.password ?? ""), env);
    const cookie = login.headers.get("set-cookie") ?? "";
    const filePath = join(
      await mkdtemp(join(tmpdir(), "site-content-")),
      "site.json",
    );
    const changed = parseSiteContent({
      ...siteContent,
      stack: ["Go", "TypeScript"],
    });
    const saved = await handlePutContent(
      new Request("http://localhost/api/admin/content", {
        method: "PUT",
        headers: {
          cookie,
          origin: "http://localhost",
          host: "localhost",
          "content-type": "application/json",
        },
        body: JSON.stringify(changed),
      }),
      env,
      { filePath },
    );
    expect(saved.status).toBe(200);
    expect(await saved.json()).toMatchObject({ ok: true, mode: "file" });
    expect(await readFile(filePath, "utf8")).toBe(
      serializeSiteContent(changed),
    );
  });

  it("publishes through the GitHub contents API without leaking the token", async () => {
    const token = "github-token-should-stay-secret";
    const calls: string[] = [];
    const fetchImpl: typeof fetch = async (input, init) => {
      calls.push(`${init?.method ?? "GET"} ${String(input)}`);
      const header = new Headers(init?.headers).get("authorization") ?? "";
      expect(header).toBe(`Bearer ${token}`);
      if (init?.method === "PUT") {
        return new Response(
          JSON.stringify({
            commit: {
              html_url:
                "https://github.com/ramonfullstack/ramonfullstack-portifolio/commit/abc",
            },
          }),
          { status: 200 },
        );
      }
      return new Response(
        JSON.stringify({
          sha: "old",
          content: Buffer.from("{}\n").toString("base64"),
        }),
        { status: 200 },
      );
    };

    const published = await commitSiteJson(
      { ...env, githubToken: token },
      serializeSiteContent(siteContent),
      fetchImpl,
    );
    expect(published).toEqual({
      ok: true,
      mode: "github",
      commitUrl:
        "https://github.com/ramonfullstack/ramonfullstack-portifolio/commit/abc",
    });
    expect(calls.some((call) => call.startsWith("PUT"))).toBe(true);
    expect(JSON.stringify(published)).not.toContain(token);

    const denied = await commitSiteJson(
      { ...env, githubToken: token },
      serializeSiteContent(siteContent),
      async () => new Response("bad token", { status: 401 }),
    );
    expect(denied.ok).toBe(false);
    if (!denied.ok) expect(denied.error).not.toContain(token);
  });

  it("does not write a file in production when the GitHub token is missing", async () => {
    const login = await handleLogin(loginRequest(env.password ?? ""), env);
    const cookie = login.headers.get("set-cookie") ?? "";
    const saved = await handlePutContent(
      new Request("http://localhost/api/admin/content", {
        method: "PUT",
        headers: {
          cookie,
          origin: "http://localhost",
          host: "localhost",
          "content-type": "application/json",
        },
        body: JSON.stringify(siteContent),
      }),
      { ...env, production: true, githubToken: undefined },
    );
    expect(saved.status).toBe(500);
    const body = (await saved.json()) as { error: string };
    expect(body.error).toMatch(/GITHUB_TOKEN/);
  });
});
