import { createFileRoute } from "@tanstack/react-router";
import Awareness from "@/pages/awareness";

export const Route = createFileRoute("/public-awareness/print-media")({
  component: () => (
    <Awareness
      initialCategory="Print Media Campaign"
      initialItem="New Year Advertisements"
    />
  ),
});
