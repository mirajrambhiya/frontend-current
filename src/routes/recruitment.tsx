import { createFileRoute } from "@tanstack/react-router";
import Recruitment from "@/pages/recruitment/recruitment";

export const Route = createFileRoute("/recruitment")({
  component: Recruitment,
});
