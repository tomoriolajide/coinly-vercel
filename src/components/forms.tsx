"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  countries,
  topics,
  validateContact,
  validateSignup,
  type FieldErrors,
} from "@/lib/validation";
import { CheckCircleIcon } from "./Icons";

type Status = "idle" | "submitting" | "success" | "error";

function useForm(endpoint: string, validate: (v: Record<string, unknown>) => { ok: boolean; errors: FieldErrors }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const focusFirstError = (errs: FieldErrors) => {
    const first = Object.keys(errs)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const values: Record<string, unknown> = Object.fromEntries(fd.entries());
    values.terms = fd.get("terms") === "on";

    const result = validate(values);
    setErrors(result.errors);
    if (!result.ok) {
      focusFirstError(result.errors);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus("success");
      } else if (json.errors) {
        setErrors(json.errors);
        setStatus("idle");
        focusFirstError(json.errors);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  /** Clear a field's error as soon as the person edits it. */
  const clear = (name: string) => {
    if (!errors[name]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  return { formRef, errors, status, onSubmit, clear, reset: () => setStatus("idle") };
}

function Field({
  name,
  label,
  error,
  hint,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  children: (a11y: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
}) {
  const id = `f-${name}`;
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ");
  return (
    <div className="field" data-invalid={error ? "true" : undefined}>
      <label htmlFor={id}>{label}</label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy || undefined })}
      {hint && !error ? (
        <span id={`${id}-hint`} className="field__hint">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={`${id}-error`} className="field__error">
          {error}
        </span>
      ) : null}
    </div>
  );
}

function Submit({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button type="submit" className="btn btn--lg" disabled={busy} aria-busy={busy}>
      {busy ? <span className="spinner" aria-hidden="true" /> : null}
      {busy ? "Sending…" : children}
    </button>
  );
}

function Success({ title, body, action }: { title: string; body: string; action: ReactNode }) {
  return (
    <div className="form-success" role="status">
      <div className="form-success__icon">
        <CheckCircleIcon size={32} />
      </div>
      <h2>{title}</h2>
      <p>{body}</p>
      {action}
    </div>
  );
}

export function SignupForm() {
  const { formRef, errors, status, onSubmit, clear } = useForm("/api/signup", validateSignup);

  if (status === "success") {
    return (
      <Success
        title="You're on the list"
        body="Check your inbox for a link to download the app and verify your identity. It takes about two minutes."
        action={
          <Link href="/" className="btn">
            Back to home
          </Link>
        }
      />
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        <Field name="firstName" label="First name" error={errors.firstName}>
          {(a) => <input {...a} name="firstName" autoComplete="given-name" placeholder="Christopher" onInput={() => clear("firstName")} />}
        </Field>
        <Field name="lastName" label="Last name" error={errors.lastName}>
          {(a) => <input {...a} name="lastName" autoComplete="family-name" placeholder="Okafor" onInput={() => clear("lastName")} />}
        </Field>
      </div>
      <Field name="email" label="Email" error={errors.email} hint="We'll send your download link here.">
        {(a) => (
          <input
            {...a}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="you@example.com"
            onInput={() => clear("email")}
          />
        )}
      </Field>
      <Field name="country" label="Country of residence" error={errors.country}>
        {(a) => (
          <select {...a} name="country" autoComplete="country-name" defaultValue="" onChange={() => clear("country")}>
            <option value="" disabled>
              Choose a country
            </option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        )}
      </Field>
      <div>
        <label className="check">
          <input
            type="checkbox"
            name="terms"
            aria-invalid={errors.terms ? true : undefined}
            aria-describedby={errors.terms ? "f-terms-error" : undefined}
            onChange={() => clear("terms")}
          />
          <span>
            I agree to Coinly&apos;s <Link href="/terms">Terms</Link> and <Link href="/privacy">Privacy Policy</Link>.
          </span>
        </label>
        {errors.terms ? (
          <span id="f-terms-error" className="field__error">
            {errors.terms}
          </span>
        ) : null}
      </div>
      {status === "error" ? (
        <p className="form-alert" role="alert">
          We couldn&apos;t create your account just now. Check your connection and try again.
        </p>
      ) : null}
      <Submit busy={status === "submitting"}>Create account</Submit>
    </form>
  );
}

export function ContactForm() {
  const { formRef, errors, status, onSubmit, clear, reset } = useForm("/api/contact", validateContact);

  if (status === "success") {
    return (
      <Success
        title="Message sent"
        body="Thanks for getting in touch. Our team usually replies within an hour."
        action={
          <button type="button" className="btn" onClick={reset}>
            Send another message
          </button>
        }
      />
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        <Field name="name" label="Name" error={errors.name}>
          {(a) => <input {...a} name="name" autoComplete="name" placeholder="Your name" onInput={() => clear("name")} />}
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          {(a) => (
            <input
              {...a}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@example.com"
              onInput={() => clear("email")}
            />
          )}
        </Field>
      </div>
      <Field name="topic" label="What's it about?" error={errors.topic}>
        {(a) => (
          <select {...a} name="topic" defaultValue="" onChange={() => clear("topic")}>
            <option value="" disabled>
              Choose a topic
            </option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        )}
      </Field>
      <Field name="message" label="Message" error={errors.message}>
        {(a) => <textarea {...a} name="message" placeholder="How can we help?" maxLength={2000} onInput={() => clear("message")} />}
      </Field>
      {status === "error" ? (
        <p className="form-alert" role="alert">
          We couldn&apos;t send your message just now. Check your connection and try again.
        </p>
      ) : null}
      <Submit busy={status === "submitting"}>Send message</Submit>
    </form>
  );
}
