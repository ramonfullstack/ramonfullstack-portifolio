import { readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { AdminEnv } from "@/lib/admin/env";
import {
  parseSiteContent,
  serializeSiteContent,
  siteContent,
  type SiteContent,
} from "@/lib/site/site-content";

export const siteJsonPath = join(process.cwd(), "content/site.json");

export type SaveResult =
  | {
      ok: true;
      mode: "github" | "file";
      unchanged?: boolean;
      commitUrl?: string;
    }
  | { ok: false; error: string; status: number };

type FetchLike = typeof fetch;

function encodeBase64(value: string): string {
  return Buffer.from(value, "utf8").toString("base64");
}

function decodeBase64(value: string): string {
  return Buffer.from(value.replace(/\s/g, ""), "base64").toString("utf8");
}

function sameDocument(left: string, right: string): boolean {
  try {
    return (
      serializeSiteContent(parseSiteContent(JSON.parse(left))) ===
      serializeSiteContent(parseSiteContent(JSON.parse(right)))
    );
  } catch {
    return left.trim() === right.trim();
  }
}

export async function commitSiteJson(
  env: AdminEnv,
  json: string,
  fetchImpl: FetchLike = fetch,
): Promise<SaveResult> {
  if (!env.githubToken)
    return {
      ok: false,
      status: 500,
      error: "GITHUB_TOKEN não está configurado.",
    };
  if (!/^[^/\s]+\/[^/\s]+$/.test(env.githubRepo)) {
    return {
      ok: false,
      status: 500,
      error: "GITHUB_REPO deve estar no formato owner/repositorio.",
    };
  }

  const headers = {
    Authorization: `Bearer ${env.githubToken}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "ramon-portfolio-admin",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const path = env.contentPath.split("/").map(encodeURIComponent).join("/");
  const endpoint = `https://api.github.com/repos/${env.githubRepo}/contents/${path}`;

  const current = await fetchImpl(
    `${endpoint}?ref=${encodeURIComponent(env.githubBranch)}`,
    { headers },
  );
  let sha: string | undefined;
  if (current.status === 200) {
    const body = (await current.json()) as { sha?: string; content?: string };
    sha = body.sha;
    if (
      typeof body.content === "string" &&
      sameDocument(decodeBase64(body.content), json)
    ) {
      return { ok: true, mode: "github", unchanged: true };
    }
  } else if (current.status !== 404) {
    return { ok: false, status: 502, error: githubError(current.status) };
  }

  const response = await fetchImpl(endpoint, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: "content: atualiza o site pelo admin",
      content: encodeBase64(json),
      branch: env.githubBranch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (response.status === 409) {
    return {
      ok: false,
      status: 409,
      error:
        "O arquivo mudou no GitHub. Recarregue o admin e tente salvar de novo.",
    };
  }
  if (!response.ok)
    return { ok: false, status: 502, error: githubError(response.status) };

  const created = (await response.json()) as { commit?: { html_url?: string } };
  const commitUrl = created.commit?.html_url;
  return commitUrl
    ? { ok: true, mode: "github", commitUrl }
    : { ok: true, mode: "github" };
}

function githubError(status: number): string {
  if (status === 401 || status === 403) {
    return "O GitHub recusou o token. Confira GITHUB_TOKEN na Vercel, com permissão Contents: Read and write neste repositório.";
  }
  if (status === 404) {
    return "Repositório ou arquivo não encontrado. Confira GITHUB_REPO e GITHUB_BRANCH.";
  }
  return `Não foi possível publicar no GitHub (resposta ${status}).`;
}

export async function loadEditableContent(
  env: AdminEnv,
  filePath = siteJsonPath,
): Promise<SiteContent> {
  if (!env.production && !env.vercel) {
    const text = await readFile(filePath, "utf8");
    return parseSiteContent(JSON.parse(text) as unknown);
  }
  return siteContent;
}

export async function writeSiteJson(
  json: string,
  filePath = siteJsonPath,
): Promise<void> {
  const temporary = `${filePath}.tmp`;
  await writeFile(temporary, json, "utf8");
  await rename(temporary, filePath);
}

export async function saveSiteContent(
  content: SiteContent,
  env: AdminEnv,
  deps: { fetchImpl?: FetchLike; filePath?: string } = {},
): Promise<SaveResult> {
  const json = serializeSiteContent(content);
  if (env.githubToken) return commitSiteJson(env, json, deps.fetchImpl);
  if (env.production || env.vercel) {
    return {
      ok: false,
      status: 500,
      error:
        "GITHUB_TOKEN não está configurado. Na Vercel, o salvamento publica content/site.json no GitHub e isso dispara o deploy.",
    };
  }
  await writeSiteJson(json, deps.filePath ?? siteJsonPath);
  return { ok: true, mode: "file" };
}
