import { createFileRoute } from "@tanstack/react-router";
import IndustriesLocation from "@/pages/consent-management/IndustriesLocation";

export const Route = createFileRoute("/consent-management/industrieslocation")({
  component: IndustriesLocation,
});
