import { createFileRoute } from "@tanstack/react-router";
import NationalConsumerForum from "@/pages/compliance-enforcement/legal-matters/nationalconsumerforum";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/nationalconsumerforum"
)({
  component: NationalConsumerForum,
});
