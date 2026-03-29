import { createFileRoute } from "@tanstack/react-router";
import Offices from "@/pages/navbanner-aboutus/Offices";

export const Route = createFileRoute("/about/offices")({
  component: Offices,
});
