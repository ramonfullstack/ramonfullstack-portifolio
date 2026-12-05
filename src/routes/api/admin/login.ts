import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/admin/login")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleLogin } = await import("@/lib/admin/handlers.server");
        return handleLogin(request);
      },
    },
  },
});
