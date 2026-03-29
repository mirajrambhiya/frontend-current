import { createFileRoute } from "@tanstack/react-router";
import Archive2019 from "@/pages/waste-management/solid-waste/archive-2019";

export const Route = createFileRoute(
  "/waste-management/solid-waste/archive/2019"
)({
  component: Archive2019,
});
