import { createFileRoute } from "@tanstack/react-router";
import OrganizationalStructure from "@/pages/navbanner-aboutus/OrganizationalStructure";

export const Route = createFileRoute("/about/organizationalstructure")({
  component: OrganizationalStructure,
});
