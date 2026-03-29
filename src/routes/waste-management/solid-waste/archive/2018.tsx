import { createFileRoute } from "@tanstack/react-router";
import Archive2018 from "@/pages/waste-management/solid-waste/archive-2018";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2018"
)({
  component: Archive2018,
});
