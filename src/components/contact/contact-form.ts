export type ContactValues = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function validateContact(values: ContactValues, copy: { errorRequired: string; errorEmail: string }): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(values) as (keyof ContactValues)[]).forEach(key => {
    if (!values[key].trim()) errors[key] = copy.errorRequired;
  });
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = copy.errorEmail;
  return errors;
}

/** Keeps the existing email-app flow; this does not claim to send mail through a server. */
export function contactEmailHref(values: ContactValues, recipient: string): string {
  const body = [`Name: ${values.name.trim()}`, `Email: ${values.email.trim()}`, "", values.message.trim()].join("\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
}
