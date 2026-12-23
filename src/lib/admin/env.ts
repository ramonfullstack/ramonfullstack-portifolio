export type AdminEnv = {
  password: string | undefined;
  sessionSecret: string | undefined;
  githubToken: string | undefined;
  githubRepo: string;
  githubBranch: string;
  contentPath: string;
  vercel: boolean;
  production: boolean;
};

function read(name: string): string | undefined {
  const value = process.env[name];
  return value && value.length > 0 ? value : undefined;
}

export function readAdminEnv(overrides: Partial<AdminEnv> = {}): AdminEnv {
  return {
    password: overrides.password ?? read("ADMIN_PASSWORD"),
    sessionSecret: overrides.sessionSecret ?? read("ADMIN_SESSION_SECRET"),
    githubToken: overrides.githubToken ?? read("GITHUB_TOKEN"),
    githubRepo:
      overrides.githubRepo ??
      read("GITHUB_REPO") ??
      "ramonfullstack/ramonfullstack-portifolio",
    githubBranch: overrides.githubBranch ?? read("GITHUB_BRANCH") ?? "main",
    contentPath:
      overrides.contentPath ??
      read("GITHUB_CONTENT_PATH") ??
      "content/site.json",
    vercel: overrides.vercel ?? process.env["VERCEL"] === "1",
    production:
      overrides.production ??
      (process.env["NODE_ENV"] === "production" ||
        process.env["VERCEL"] === "1"),
  };
}

export function sessionConfigError(env: AdminEnv): string | undefined {
  if (!env.password || !env.sessionSecret) {
    return "O admin ainda não foi configurado. Defina ADMIN_PASSWORD e ADMIN_SESSION_SECRET.";
  }
  if (env.sessionSecret.length < 16) {
    return "ADMIN_SESSION_SECRET precisa ter pelo menos 16 caracteres.";
  }
  return undefined;
}
