import { createFileRoute } from "@tanstack/react-router";
import Inventory from "@/pages/waste-management/hazardous-waste/inventory";

export const Route = createFileRoute(
  "/waste-management/hazardous-waste/inventory"
)({
  component: Inventory,
});
