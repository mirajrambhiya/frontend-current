import { createFileRoute } from "@tanstack/react-router";
import ModelTenderDoc from "@/pages/notices/modeltenderdoc";

export const Route = createFileRoute("/notices/modeltenderdoc")({
  component: ModelTenderDoc,
});
