import { createFileRoute } from "@tanstack/react-router";
import InfoOfficers from "@/pages/rti/informationofficers";

export const Route = createFileRoute("/rti/information-officers")({
  component: InfoOfficers,
});
