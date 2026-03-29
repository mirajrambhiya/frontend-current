import { createFileRoute } from "@tanstack/react-router";
import BiomedicalWaste from "@/pages/waste-management/biomedical-waste/biomedical-waste";

export const Route = createFileRoute("/waste-management/biomedical-waste")({
  component: BiomedicalWaste,
});
