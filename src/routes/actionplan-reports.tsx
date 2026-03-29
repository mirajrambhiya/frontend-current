import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/actionplan-reports")({
  component: () => <Outlet />,
});
