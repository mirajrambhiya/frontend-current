import { createFileRoute } from "@tanstack/react-router";
import ThaneBelapur from "@/pages/waste-management/effluent-plant/thane-belapur";

export const Route = createFileRoute(
  "/waste-management/common-effluent-treatment-plant/thane-belapur"
)({
  component: ThaneBelapur,
});
