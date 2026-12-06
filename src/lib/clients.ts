/** Only publish clients and quotes with evidence and publication approval. */
export type Client = {
  name: string;
  logo?: { src: string; width: number; height: number; heightClass: string };
  feedback?: { quote: string; person: string; role: string; photo?: string; approved?: boolean };
};
export const clients: Client[] = [];
export const testimonials = clients.filter(
  (c): c is Client & { feedback: NonNullable<Client["feedback"]> } =>
    c.feedback?.approved === true && !!c.feedback.quote && !!c.feedback.person && !!c.feedback.role,
);
