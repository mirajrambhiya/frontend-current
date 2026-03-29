import { createFileRoute } from "@tanstack/react-router";
import MissionLife from "@/pages/MissionLife";

export const Route = createFileRoute("/missionlife")({
  component: MissionLife,
});
