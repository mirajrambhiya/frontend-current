import { createFileRoute } from "@tanstack/react-router";
import Registration from "@/pages/waste-management/hazardous-waste/registration";

export const Route = createFileRoute(
  "/waste-management/hazardous-waste/registration"
)({
  component: Registration,
});
