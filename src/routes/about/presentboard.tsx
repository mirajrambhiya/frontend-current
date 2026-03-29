import { createFileRoute } from "@tanstack/react-router";
import Presentboard from "@/pages/navbanner-aboutus/Presentboard";

export const Route = createFileRoute("/about/presentboard")({
  component: Presentboard,
});
