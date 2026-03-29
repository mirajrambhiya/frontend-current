import { createFileRoute } from "@tanstack/react-router";
import Committees from "@/pages/consent-management/committees";

export const Route = createFileRoute("/consent-management/committees")({
  component: Committees,
});
