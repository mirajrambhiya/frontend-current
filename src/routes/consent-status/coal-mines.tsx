import { createFileRoute } from "@tanstack/react-router";
import AmendedConsentsMines from "@/components/AmendedConsentsMines";

export const Route = createFileRoute("/consent-status/coal-mines")({
  component: AmendedConsentsMines,
});
