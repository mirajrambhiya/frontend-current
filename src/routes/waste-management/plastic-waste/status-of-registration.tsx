import { createFileRoute } from "@tanstack/react-router";
import StatusOfRegistration from "@/pages/waste-management/plastic-waste/status-of-registration";

export const Route = createFileRoute(
  "/waste-management/plastic-waste/status-of-registration"
)({
  component: StatusOfRegistration,
});
