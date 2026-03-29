import { createFileRoute } from "@tanstack/react-router";
import CCMeetings from "@/components/CCMeetings";

export const Route = createFileRoute("/cc-meetings")({
  component: CCMeetings,
});
