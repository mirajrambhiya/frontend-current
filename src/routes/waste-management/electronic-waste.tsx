import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/waste-management/electronic-waste")({
  component: () => <Outlet />,
});
