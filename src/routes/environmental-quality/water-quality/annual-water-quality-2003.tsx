import { createFileRoute } from "@tanstack/react-router";
import WaterQuality2003 from "@/pages/water-quality/2003";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/annual-water-quality-2003"
)({
  component: WaterQuality2003,
});
