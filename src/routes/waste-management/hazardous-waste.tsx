import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/waste-management/hazardous-waste")({
  component: () => <Outlet />,
});
