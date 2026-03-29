import { createFileRoute } from "@tanstack/react-router";
import ReportsDocuments from "@/pages/reports-documents";

export const Route = createFileRoute("/reports-documents/")({
  component: ReportsDocuments,
});
