"use client";

import { useState, type FormEvent } from "react";
import { LoaderCircle, Send } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  requests: "",
};

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone is required.";
  } else if (values.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!values.date) {
    errors.date = "Date is required.";
  } else {
    const selected = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      errors.date = "Choose today or a future date.";
    }
  }

  if (!values.time) {
    errors.time = "Time is required.";
  }

  const guests = Number(values.guests);
  if (!values.guests || Number.isNaN(guests) || guests < 1 || guests > 12) {
    errors.guests = "Guests must be between 1 and 12.";
  }

  return errors;
}

const fieldClass =
  "mt-1.5 w-full border border-border bg-bg px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent";

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [formError, setFormError] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setFormError(null);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus("loading");

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("success");
      setValues(initial);
      setErrors({});
    } catch {
      setStatus("error");
      setFormError("Something went wrong. Please try again or call us.");
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-border bg-bg p-6"
        role="status"
        aria-live="polite"
      >
        <h3 className="font-display text-2xl text-ink">Request received</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Thanks — this demo form does not send a real reservation yet. We&apos;ll
          confirm by phone or email when a booking provider is connected.
        </p>
        <button
          type="button"
          className="mt-6 inline-flex items-center justify-center border border-ink/25 bg-transparent px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink/50"
          onClick={() => setStatus("idle")}
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={status === "loading"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="text-sm text-ink">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={fieldClass}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            disabled={status === "loading"}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-sm text-accent">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="text-sm text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            disabled={status === "loading"}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-sm text-accent">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="text-sm text-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            disabled={status === "loading"}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-sm text-accent">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="date" className="text-sm text-ink">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            className={fieldClass}
            value={values.date}
            onChange={(event) => update("date", event.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
            disabled={status === "loading"}
          />
          {errors.date ? (
            <p id="date-error" className="mt-1.5 text-sm text-accent">
              {errors.date}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="time" className="text-sm text-ink">
            Time
          </label>
          <input
            id="time"
            name="time"
            type="time"
            className={fieldClass}
            value={values.time}
            onChange={(event) => update("time", event.target.value)}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? "time-error" : undefined}
            disabled={status === "loading"}
          />
          {errors.time ? (
            <p id="time-error" className="mt-1.5 text-sm text-accent">
              {errors.time}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="guests" className="text-sm text-ink">
            Number of guests
          </label>
          <input
            id="guests"
            name="guests"
            type="number"
            min={1}
            max={12}
            className={fieldClass}
            value={values.guests}
            onChange={(event) => update("guests", event.target.value)}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? "guests-error" : undefined}
            disabled={status === "loading"}
          />
          {errors.guests ? (
            <p id="guests-error" className="mt-1.5 text-sm text-accent">
              {errors.guests}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="requests" className="text-sm text-ink">
            Special requests
          </label>
          <textarea
            id="requests"
            name="requests"
            rows={4}
            className={`${fieldClass} resize-y`}
            value={values.requests}
            onChange={(event) => update("requests", event.target.value)}
            disabled={status === "loading"}
          />
        </div>
      </div>

      {formError ? (
        <p className="text-sm text-accent" role="alert">
          {formError}
        </p>
      ) : null}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 border border-transparent bg-accent px-5 py-2.5 text-sm tracking-wide text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.75} aria-hidden />
        ) : (
          <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        )}
        {status === "loading" ? "Sending…" : "Request a table"}
      </button>
    </form>
  );
}
