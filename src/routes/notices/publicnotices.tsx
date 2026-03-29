import { createFileRoute } from "@tanstack/react-router";
import PublicNotices from "@/pages/notices/publicnotices";

export const Route = createFileRoute("/notices/publicnotices")({
  component: PublicNotices,
});
