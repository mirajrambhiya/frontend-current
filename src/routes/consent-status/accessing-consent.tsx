import { createFileRoute } from "@tanstack/react-router";
import AccessingConsent from "@/components/AccessingConsent";

export const Route = createFileRoute("/consent-status/accessing-consent")({
  component: AccessingConsent,
});
