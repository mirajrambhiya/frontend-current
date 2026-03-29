import { createFileRoute } from "@tanstack/react-router";
import WaterAndAir from "@/pages/consent-management/waterandair";

export const Route = createFileRoute("/consent-management/water-air-act")({
  component: WaterAndAir,
});
