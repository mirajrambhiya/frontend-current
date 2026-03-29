import { createFileRoute } from "@tanstack/react-router";
import Maps from "@/pages/water-quality/Maps";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/maps"
)({
  component: Maps,
});
