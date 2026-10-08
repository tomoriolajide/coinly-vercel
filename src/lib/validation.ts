export type FieldErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const countries = ["United Kingdom", "Nigeria", "Ghana", "Kenya", "South Africa", "Germany", "France", "Netherlands", "Other"];

export const topics = ["General question", "Account support", "Payments", "Careers", "Press & partnerships"];

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateSignup(input: Record<string, unknown>) {
  const data = {
    firstName: str(input.firstName),
    lastName: str(input.lastName),
    email: str(input.email).toLowerCase(),
    country: str(input.country),
    terms: input.terms === true || input.terms === "on",
  };
  const errors: FieldErrors = {};
  if (!data.firstName) errors.firstName = "Enter your first name.";
  if (!data.lastName) errors.lastName = "Enter your last name.";
  if (!data.email) errors.email = "Enter your email address.";
  else if (!EMAIL.test(data.email)) errors.email = "Enter an email address like name@example.com.";
  if (!countries.includes(data.country)) errors.country = "Choose the country you live in.";
  if (!data.terms) errors.terms = "Accept the terms to create your account.";
  return { data, errors, ok: Object.keys(errors).length === 0 };
}

export function validateContact(input: Record<string, unknown>) {
  const data = {
    name: str(input.name),
    email: str(input.email).toLowerCase(),
    topic: str(input.topic),
    message: str(input.message),
  };
  const errors: FieldErrors = {};
  if (!data.name) errors.name = "Enter your name.";
  if (!data.email) errors.email = "Enter your email address.";
  else if (!EMAIL.test(data.email)) errors.email = "Enter an email address like name@example.com.";
  if (!topics.includes(data.topic)) errors.topic = "Choose what your message is about.";
  if (data.message.length < 10) errors.message = "Tell us a little more — at least 10 characters.";
  else if (data.message.length > 2000) errors.message = "Keep your message under 2,000 characters.";
  return { data, errors, ok: Object.keys(errors).length === 0 };
}
