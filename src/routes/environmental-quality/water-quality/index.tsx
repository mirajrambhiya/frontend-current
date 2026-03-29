import { createFileRoute } from "@tanstack/react-router";
import WaterQuality from "@/pages/water-quality/WaterQuality";

export const Route = createFileRoute(
    "/environmental-quality/water-quality/"
)({
    component: WaterQuality,
});
