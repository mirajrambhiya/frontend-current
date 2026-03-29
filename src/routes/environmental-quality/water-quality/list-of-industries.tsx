import { createFileRoute } from "@tanstack/react-router";
import ListOfIndustries from "@/pages/water-quality/ListOfIndustries";

export const Route = createFileRoute(
  "/environmental-quality/water-quality/list-of-industries"
)({
  component: ListOfIndustries,
});
