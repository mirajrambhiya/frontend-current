import { createFileRoute } from "@tanstack/react-router";
import NoticeCirculars from "@/pages/notices/circulars";

export const Route = createFileRoute("/notices/publichearings/circulars")({
  component: NoticeCirculars,
});
