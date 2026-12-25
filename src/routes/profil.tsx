import { createFileRoute } from "@tanstack/react-router";
import { Landing, landingHead } from "@/components/landing";

export const Route = createFileRoute("/profil")({
  head: landingHead,
  component: Landing,
});
