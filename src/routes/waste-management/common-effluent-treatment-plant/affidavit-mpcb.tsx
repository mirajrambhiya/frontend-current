import { createFileRoute } from "@tanstack/react-router";
import AffidavitMPCB from "@/pages/waste-management/effluent-plant/affidavit-mpcb";

export const Route = createFileRoute(
  "/waste-management/common-effluent-treatment-plant/affidavit-mpcb"
)({
  component: AffidavitMPCB,
});
