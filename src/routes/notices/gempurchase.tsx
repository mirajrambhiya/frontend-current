import { createFileRoute } from "@tanstack/react-router";
import GemPurchase from "@/pages/notices/gempurchase";

export const Route = createFileRoute("/notices/gempurchase")({
  component: GemPurchase,
});
