import { createFileRoute } from "@tanstack/react-router";
import RTS from "@/pages/rts/rts";

export const Route = createFileRoute("/rts")({
  component: RTS,
});
