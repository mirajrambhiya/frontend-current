import { createFileRoute } from "@tanstack/react-router";
import EffluentPlant from "@/pages/waste-management/effluent-plant/effluent-plant";

export const Route = createFileRoute(
    "/waste-management/common-effluent-treatment-plant/"
)({
    component: EffluentPlant,
});
