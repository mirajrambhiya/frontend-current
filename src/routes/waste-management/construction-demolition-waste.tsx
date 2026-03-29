import { createFileRoute } from "@tanstack/react-router";
import ConstructionDemolition from "@/pages/waste-management/construction-demolition/construction-demolition";

export const Route = createFileRoute(
  "/waste-management/construction-demolition-waste"
)({
  component: ConstructionDemolition,
});
