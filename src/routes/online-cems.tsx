import { createFileRoute } from "@tanstack/react-router";
import OnlineCEMS from "@/components/OnlineCEMS";

export const Route = createFileRoute("/online-cems")({
  component: OnlineCEMS,
});
