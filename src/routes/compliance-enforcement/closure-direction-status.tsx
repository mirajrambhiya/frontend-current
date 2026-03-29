import { createFileRoute } from "@tanstack/react-router";
import ClosureDirectionStatus from "@/pages/compliance-enforcement/closure-direction-status";

export const Route = createFileRoute(
  "/compliance-enforcement/closure-direction-status"
)({
  component: ClosureDirectionStatus,
});
