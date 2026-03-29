import { createFileRoute } from "@tanstack/react-router";
import WaterQuality2006 from "@/pages/water-quality/2006";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/annual-water-quality-2006"
)({
  component: WaterQuality2006,
});
