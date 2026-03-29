import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/environmental-quality/air-quality")({
  component: () => <Outlet />,
});
