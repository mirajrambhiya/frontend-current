import { createFileRoute } from "@tanstack/react-router";
import Conducted from "@/pages/notices/conducted";

export const Route = createFileRoute("/notices/publichearings/conducted")({
  component: Conducted,
});
