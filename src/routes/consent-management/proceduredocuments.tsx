import { createFileRoute } from "@tanstack/react-router";
import ProcedureDocuments from "@/pages/consent-management/proceduredocuments";

export const Route = createFileRoute("/consent-management/proceduredocuments")({
  component: ProcedureDocuments,
});
