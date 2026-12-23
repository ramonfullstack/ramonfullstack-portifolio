import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/admin/content")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { handleGetContent } =
          await import("@/lib/admin/handlers.server");
        return handleGetContent(request);
      },
      PUT: async ({ request }) => {
        const { handlePutContent } =
          await import("@/lib/admin/handlers.server");
        return handlePutContent(request);
      },
    },
  },
});
