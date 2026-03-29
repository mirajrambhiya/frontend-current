import { createFileRoute } from "@tanstack/react-router";
import Archive2005 from "@/pages/waste-management/solid-waste/archive-2005";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2005"
)({
  component: Archive2005,
});
