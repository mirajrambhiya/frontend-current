import { createFileRoute } from "@tanstack/react-router";
import Categorisation from "@/pages/consent-management/Categorisation";

export const Route = createFileRoute("/consent-management/categorisation")({
  component: Categorisation,
});
