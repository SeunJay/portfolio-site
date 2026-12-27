"use client";

import { useRef, useState } from "react";
import { profile } from "@/lib/profile";
import { buttonStyles } from "./ui/button";
import { Spinner } from "./ui/spinner";

const FORM_URL = "https://getform.io/f/e7322007-d216-4bbf-ac89-8dee91d22217";
const TIMEOUT_MS = 15_000;
/** Getform's spam trap field. People never see it, so only bots fill it in. */
const TRAP_FIELD = "_gotcha";

type Status = "idle" | "sending" | "sent" | "failed";

const fieldStyles =
  "mt-2 w-full rounded-md border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-colors hover:border-foreground";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  // State updates too late to stop a fast double click, a ref does not
  const sending = useRef(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    // Spaces alone pass the browser's "required" check, so clear them and check again
    for (const name of ["name", "email", "message"]) {
      const value = String(data.get(name)).trim();
      data.set(name, value);
      if (!value) {
        const field = form.elements.namedItem(name) as HTMLInputElement;
        field.value = "";
        field.reportValidity();
        return;
      }
    }

    if (data.get(TRAP_FIELD)) {
      form.reset();
      setStatus("sent");
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Contact form failed", error);
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  };

  return (
    // Without JavaScript the browser posts straight to the form service, which keeps
    // the visitor's details out of the page address
    <form
      action={FORM_URL}
      method="post"
      onSubmit={handleSubmit}
      onInput={() => status === "sent" && setStatus("idle")}
      className="rounded-lg border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            readOnly={status === "sending"}
            className={fieldStyles}
          />
        </label>
        <label className="block text-sm font-medium">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            readOnly={status === "sending"}
            className={fieldStyles}
          />
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={6}
            required
            readOnly={status === "sending"}
            className={`${fieldStyles} resize-y`}
          />
        </label>
      </div>

      <div className="hidden" aria-hidden="true">
        <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className={buttonStyles({
            className: "shrink-0 aria-disabled:cursor-wait aria-disabled:opacity-60",
          })}
        >
          {status === "sending" && <Spinner aria-hidden="true" />}
          {status === "sending" ? "Sending" : status === "failed" ? "Try again" : "Send message"}
        </button>
        <div aria-live="polite" className="text-sm leading-relaxed">
          {status === "sent" && (
            <p>Thanks, your message is on its way. I&apos;ll reply by email.</p>
          )}
          {status === "failed" && (
            <p className="text-destructive">
              I couldn&apos;t confirm that your message was sent. It&apos;s still here, so you
              can try again, or email{" "}
              <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                {profile.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
