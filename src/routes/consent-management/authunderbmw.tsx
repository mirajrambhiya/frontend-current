import { createFileRoute } from "@tanstack/react-router";
import AuthUnderBMW from "@/pages/consent-management/authunderbmw";

export const Route = createFileRoute("/consent-management/authunderbmw")({
  component: AuthUnderBMW,
});
