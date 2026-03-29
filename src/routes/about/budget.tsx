import { createFileRoute } from "@tanstack/react-router";
import Budget from "@/pages/navbanner-aboutus/Budget";

export const Route = createFileRoute("/about/budget")({
  component: Budget,
});
