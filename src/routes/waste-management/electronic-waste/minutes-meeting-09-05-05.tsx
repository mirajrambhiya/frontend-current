import { createFileRoute } from "@tanstack/react-router";
import MinutesMeeting2005 from "@/pages/waste-management/electronic-waste/minutes-2005";

export const Route = createFileRoute(
  "/waste-management/electronic-waste/minutes-meeting-09-05-05"
)({
  component: MinutesMeeting2005,
});
