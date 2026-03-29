import { createFileRoute } from "@tanstack/react-router";
import NationalGreenTribunalArchive from "@/pages/compliance-enforcement/legal-matters/nationalgreentribunal-archive";

export const Route = createFileRoute(
  "/compliance-enforcement/legal-matters/nationalgreentribunal-archive"
)({
  component: NationalGreenTribunalArchive,
});
