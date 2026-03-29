import { createFileRoute } from "@tanstack/react-router";
import OfficeInCharge from "@/pages/navbanner-aboutus/officein-charge";

export const Route = createFileRoute("/about/officein-charge")({
  component: OfficeInCharge,
});
