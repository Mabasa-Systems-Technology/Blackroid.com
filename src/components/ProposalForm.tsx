"use client";
import { ContactForm } from "./ContactForm";
/** Compatibility export. New enquiries use the discovery flow. */
export function ProposalForm() {
  return <ContactForm initialService="Outsourced insurance operations teams" />;
}
