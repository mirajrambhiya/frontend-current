import { createFileRoute } from "@tanstack/react-router";
import Archive2011 from "@/pages/waste-management/solid-waste/archive-2011";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2011"
)({
  component: Archive2011,
});
