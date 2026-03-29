import { createFileRoute } from "@tanstack/react-router";
import Awareness from "@/pages/awareness";

export const Route = createFileRoute("/public-awareness/awareness-campaign")({
  component: Awareness,
});
