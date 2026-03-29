import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/waste-management/plastic-waste")({
  component: () => <Outlet />,
});
