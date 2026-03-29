import { createFileRoute } from "@tanstack/react-router";
import ElectronicWaste from "@/pages/waste-management/electronic-waste/electronic-waste";

export const Route = createFileRoute(
  "/waste-management/electronic-waste/"
)({
  component: ElectronicWaste,
});
