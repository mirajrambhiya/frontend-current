import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/$notFound")({
  component: () => (
    <div className="py-20 text-center">
      <h1 className="text-2xl font-semibold">Page Not Configured</h1>
      <p className="mt-2 text-sm text-gray-500">
        This menu item exists but the page is not configured yet.
      </p>
    </div>
  ),
});
