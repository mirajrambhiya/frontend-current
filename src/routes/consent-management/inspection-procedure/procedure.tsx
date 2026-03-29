import { createFileRoute } from "@tanstack/react-router";
import InspectionProcedure from "@/pages/consent-management/inspectionprocedure";

export const Route = createFileRoute(
  "/consent-management/inspection-procedure/procedure"
)({
  component: InspectionProcedure,
});
