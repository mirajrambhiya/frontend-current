import { createFileRoute } from "@tanstack/react-router";
import SolidWaste from "@/pages/waste-management/solid-waste/solid-waste";

export const Route = createFileRoute("/waste-management/solid-waste/")({
  component: SolidWaste,
});
