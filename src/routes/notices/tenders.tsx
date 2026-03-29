import { createFileRoute } from "@tanstack/react-router";
import Tenders from "@/pages/notices/tenders";

export const Route = createFileRoute("/notices/tenders")({
  component: Tenders,
});
