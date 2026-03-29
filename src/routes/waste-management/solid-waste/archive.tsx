import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/waste-management/solid-waste/archive")({
  component: () => <Outlet />,
});
