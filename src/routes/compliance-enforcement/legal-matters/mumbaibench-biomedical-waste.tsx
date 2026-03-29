import { createFileRoute } from "@tanstack/react-router";
import MumbaiBenchBiomedical from "@/pages/compliance-enforcement/legal-matters/mumbaibench-biomedical";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/mumbaibench-biomedical-waste"
)({
  component: MumbaiBenchBiomedical,
});
