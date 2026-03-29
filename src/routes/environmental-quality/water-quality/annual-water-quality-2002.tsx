import { createFileRoute } from "@tanstack/react-router";
import WaterQuality2002 from "@/pages/water-quality/2002";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/annual-water-quality-2002"
)({
  component: WaterQuality2002,
});
