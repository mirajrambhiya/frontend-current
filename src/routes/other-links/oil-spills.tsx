import { createFileRoute } from "@tanstack/react-router";
import OilSpills from "@/pages/other-links/oil-spills";

export const Route = createFileRoute("/other-links/oil-spills")({
  component: OilSpills,
});
