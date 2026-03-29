import { createFileRoute } from "@tanstack/react-router";
import CircularsEWaste from "@/pages/waste-management/electronic-waste/circulars-ewaste";

export const Route = createFileRoute(
  "/waste-management/electronic-waste/circulars"
)({
  component: CircularsEWaste,
});
