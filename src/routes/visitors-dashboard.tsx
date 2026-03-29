import { createFileRoute } from "@tanstack/react-router";
import VisitorsDashboard from "@/pages/visitors-dashboard";

export const Route = createFileRoute("/visitors-dashboard")({
  component: VisitorsDashboard,
});
