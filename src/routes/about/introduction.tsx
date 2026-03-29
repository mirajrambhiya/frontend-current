import { createFileRoute } from "@tanstack/react-router";
import Introduction from "@/pages/navbanner-aboutus/Introduction";

export const Route = createFileRoute("/about/introduction")({
  component: Introduction,
});
