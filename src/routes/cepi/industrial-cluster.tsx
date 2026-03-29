import { createFileRoute } from "@tanstack/react-router";
import IndustrialCluster from "@/pages/industrial-cluster";

export const Route = createFileRoute("/cepi/industrial-cluster")({
  component: IndustrialCluster,
});
