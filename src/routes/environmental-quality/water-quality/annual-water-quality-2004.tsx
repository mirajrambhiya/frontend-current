import { createFileRoute } from "@tanstack/react-router";
import WaterQuality2004 from "@/pages/water-quality/2004";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/annual-water-quality-2004"
)({
  component: WaterQuality2004,
});
