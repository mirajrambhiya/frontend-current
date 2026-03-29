import { createFileRoute } from "@tanstack/react-router";
import EBulletin from "@/pages/water-quality/EBulletin";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/e-bulletin"
)({
  component: EBulletin,
});
