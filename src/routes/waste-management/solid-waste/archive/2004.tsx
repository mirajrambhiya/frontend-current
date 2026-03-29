import { createFileRoute } from "@tanstack/react-router";
import Archive2004 from "@/pages/waste-management/solid-waste/archive-2004";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2004"
)({
  component: Archive2004,
});
