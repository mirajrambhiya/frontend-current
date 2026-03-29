import { createFileRoute } from "@tanstack/react-router";
import Establishment from "@/pages/navbanner-aboutus/Establishment";

export const Route = createFileRoute("/about/establishment")({
  component: Establishment,
});
