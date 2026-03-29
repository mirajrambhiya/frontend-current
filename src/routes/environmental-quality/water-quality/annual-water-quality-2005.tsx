import { createFileRoute } from "@tanstack/react-router";
import WaterQuality2005 from "@/pages/water-quality/2005";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/annual-water-quality-2005"
)({
  component: WaterQuality2005,
});
