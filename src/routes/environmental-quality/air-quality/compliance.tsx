import { createFileRoute } from "@tanstack/react-router";
import Compliance from "@/pages/air-quality/Compliance";

export const Route = createFileRoute(
  "/environmental-quality/air-quality/compliance"
)({
  component: Compliance,
});
