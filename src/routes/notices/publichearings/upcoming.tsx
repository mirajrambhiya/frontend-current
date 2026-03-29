import { createFileRoute } from "@tanstack/react-router";
import Upcoming from "@/pages/notices/upcoming";

export const Route = createFileRoute("/notices/publichearings/upcoming")({
  component: Upcoming,
});
