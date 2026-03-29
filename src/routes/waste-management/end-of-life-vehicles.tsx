import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/waste-management/end-of-life-vehicles")({
  component: () => <Outlet />,
});
