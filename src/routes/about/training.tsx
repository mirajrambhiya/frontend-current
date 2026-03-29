import { createFileRoute } from "@tanstack/react-router";
import Training from "@/pages/navbanner-aboutus/Training";

export const Route = createFileRoute("/about/training")({
  component: Training,
});
