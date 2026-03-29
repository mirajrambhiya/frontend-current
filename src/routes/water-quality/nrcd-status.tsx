import { createFileRoute } from "@tanstack/react-router";
import NRCDStatus from "@/pages/water-quality/nrcd-status";

export const Route = createFileRoute("/water-quality/nrcd-status")({
  component: NRCDStatus,
});
