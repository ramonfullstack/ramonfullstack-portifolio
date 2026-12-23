import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/admin/session")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { handleSession } = await import("@/lib/admin/handlers.server");
        return handleSession(request);
      },
    },
  },
});
