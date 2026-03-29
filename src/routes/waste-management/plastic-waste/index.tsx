import { createFileRoute } from "@tanstack/react-router";
import PlasticWaste from "@/pages/waste-management/plastic-waste/plastic-waste";

export const Route = createFileRoute(
  "/waste-management/plastic-waste/"
)({
  component: PlasticWaste,
});
