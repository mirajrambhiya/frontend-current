import { createFileRoute } from "@tanstack/react-router";
import AmendedConsents from "@/components/AmendedConsents";

export const Route = createFileRoute(
  "/consent-status/amended-consents-thermal"
)({
  component: AmendedConsents,
});
