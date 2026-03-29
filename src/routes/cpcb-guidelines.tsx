import { createFileRoute } from "@tanstack/react-router";
import CPCBGuidelines from "@/pages/cpcb-guidelines";

export const Route = createFileRoute("/cpcb-guidelines")({
  component: CPCBGuidelines,
});
