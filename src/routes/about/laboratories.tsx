import { createFileRoute } from "@tanstack/react-router";
import Laboratories from "@/pages/navbanner-aboutus/Laboratory";

export const Route = createFileRoute("/about/laboratories")({
  component: Laboratories,
});
