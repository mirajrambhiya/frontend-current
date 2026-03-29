import { createFileRoute } from "@tanstack/react-router";
import Sitemap from "../pages/sitemap/sitemap";

export const Route = createFileRoute("/sitemap")({
  component: Sitemap,
});
