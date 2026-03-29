import { createFileRoute } from "@tanstack/react-router";
import OfficeOrder from "@/pages/waste-management/electronic-waste/office-order";

export const Route = createFileRoute(
  "/waste-management/electronic-waste/office-order-formation-expert-group"
)({
  component: OfficeOrder,
});
