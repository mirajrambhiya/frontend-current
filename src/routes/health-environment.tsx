import { createFileRoute } from "@tanstack/react-router";
import HealthEnvironment from "@/pages/HealthEnvironment";

export const Route = createFileRoute("/health-environment")({
  component: HealthEnvironment,
});
