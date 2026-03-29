import { createFileRoute } from "@tanstack/react-router";
import VNITNagpur from "@/pages/water-quality/VNITNagpur";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/vnit-nagpur"
)({
  component: VNITNagpur,
});
