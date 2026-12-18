import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/admin/logout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleLogout } = await import("@/lib/admin/handlers.server");
        return handleLogout(request);
      },
    },
  },
});
