import { createFileRoute } from "@tanstack/react-router";
import ActionPlanReports from "@/pages/actionplan-reports";

export const Route = createFileRoute("/actionplan-reports/")({
  component: ActionPlanReports,
});
