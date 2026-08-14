"use client";

import { useState, type FormEvent } from "react";

type Props = {
  heading: string;
  description: string;
};

export function NewsletterForm({ heading, description }: Props) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    setError(null);
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("success");
    setEmail("");
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      <h2 className="font-display text-3xl text-ink sm:text-4xl">{heading}</h2>
      <p className="mt-4 text-sm leading-relaxed text-muted">{description}</p>

      {status === "success" ? (
        <p className="mt-8 text-sm text-ink" role="status">
          Thanks — this demo list is local only. Connect an email provider later.
        </p>
      ) : (
        <form
          onSubmit={onSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          noValidate
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={status === "loading"}
            aria-invalid={Boolean(error)}
            className="w-full border border-border bg-bg px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex shrink-0 items-center justify-center bg-accent px-5 py-2.5 text-sm text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-70"
          >
            {status === "loading" ? "Joining…" : "Join"}
          </button>
        </form>
      )}

      {error ? (
        <p className="mt-3 text-sm text-accent" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
