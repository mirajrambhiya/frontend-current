import { createFileRoute } from "@tanstack/react-router";
import Archive2009 from "@/pages/waste-management/solid-waste/archive-2009";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2009"
)({
  component: Archive2009,
});
