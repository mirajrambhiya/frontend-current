import { createFileRoute } from "@tanstack/react-router";
import MPCBEmployees from "@/pages/navbanner-aboutus/MPCBEmployees";

export const Route = createFileRoute("/about/mpcbemployees")({
  component: MPCBEmployees,
});
