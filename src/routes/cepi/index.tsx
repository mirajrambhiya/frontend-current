import { createFileRoute } from "@tanstack/react-router";
import PollutionIndex from "@/pages/pollution-index";

export const Route = createFileRoute("/cepi/")({
  component: PollutionIndex,
});
