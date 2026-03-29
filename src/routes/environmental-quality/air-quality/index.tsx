import { createFileRoute } from "@tanstack/react-router";
import AirQuality from "@/pages/air-quality/AirQuality";

export const Route = createFileRoute("/environmental-quality/air-quality/")({
  component: AirQuality,
});
