import { createFileRoute } from "@tanstack/react-router";
import HazardousWaste from "@/pages/waste-management/hazardous-waste/hazardous-waste";

export const Route = createFileRoute("/waste-management/hazardous-waste/")({
  component: HazardousWaste,
});
