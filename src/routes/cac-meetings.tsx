import { createFileRoute } from "@tanstack/react-router";
import CACMeetings from "@/components/CACMeetings";

export const Route = createFileRoute("/cac-meetings")({
  component: CACMeetings,
});
