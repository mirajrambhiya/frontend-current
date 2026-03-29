import { createFileRoute } from "@tanstack/react-router";
import NoisePollution from "@/pages/noise-pollution/noise-pollution";

export const Route = createFileRoute("/environmental-quality/noise-pollution")({
  component: NoisePollution,
});
