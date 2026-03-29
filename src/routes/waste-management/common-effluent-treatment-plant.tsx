import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/waste-management/common-effluent-treatment-plant"
)({
  component: () => <Outlet />,
});
