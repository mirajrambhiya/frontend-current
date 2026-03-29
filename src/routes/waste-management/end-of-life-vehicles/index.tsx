import { createFileRoute } from "@tanstack/react-router";
import EndOfLifeVehicles from "@/pages/waste-management/end-of-life/end-of-life-vehicles";

export const Route = createFileRoute("/waste-management/end-of-life-vehicles/")({
  component: EndOfLifeVehicles,
});
