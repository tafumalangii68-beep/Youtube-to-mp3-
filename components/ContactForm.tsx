"use client";

import { CircleAlert, CircleCheck, MessageSquare, Send } from "lucide-react";
import { useId, useState } from "react";

const MAX = 2000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Contact form without a backend: it validates the fields and opens the visitor's
 * own email app with the message pre-filled, addressed to the site's contact email.
 */
export function ContactForm({ email }: { email: string }) {
  const id = useId();
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);

  const errors = {
    name: !name.trim() ? "Please enter your name." : "",
    from: !from.trim() ? "Please enter your email address." : !EMAIL_RE.test(from.trim()) ? "Please enter a valid email address." : "",
    subject: !subject.trim() ? "Please add a subject." : "",
    message: message.trim().length < 10 ? "Please write at least 10 characters." : "",
  };
  const valid = !Object.values(errors).some(Boolean);
  const show = (k: keyof typeof errors) => touched && errors[k];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid || !email) return;
    const body = `${message.trim()}\n\n—\n${name.trim()}\n${from.trim()}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = (k: keyof typeof errors) =>
    `field ${show(k) ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" : ""}`;
  const label = (text: string, htmlFor: string) => (
    <label htmlFor={htmlFor} className="field-label">
      {text} <span className="text-ember" aria-hidden="true">*</span>
    </label>
  );
  const err = (k: keyof typeof errors) =>
    show(k) ? (
      <p id={`${id}-${k}-err`} className="mt-1 text-xs text-red-600 dark:text-red-400">
        {errors[k]}
      </p>
    ) : null;

  return (
    <section className="card overflow-hidden" aria-labelledby={`${id}-title`}>
      <div className="flex items-center gap-3 border-b border-line px-6 py-5 sm:px-8">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-ember">
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 id={`${id}-title`} className="font-display text-xl font-bold text-fg">
          Send us a message
        </h2>
      </div>

      {sent ? (
        <div className="px-6 py-10 text-center sm:px-8" role="status">
          <CircleCheck className="mx-auto h-12 w-12 text-olive" aria-hidden="true" />
          <h3 className="mt-3 font-display text-lg font-bold text-fg">Your email app should now be open</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Your message is ready to send — just press <strong className="text-fg">Send</strong> in your email app. If nothing
            opened, email us directly at{" "}
            <a href={`mailto:${email}`} className="font-semibold break-all text-ember hover:underline">
              {email}
            </a>
            .
          </p>
          <button type="button" onClick={() => setSent(false)} className="btn-secondary mt-5 text-sm">
            Write another message
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="space-y-5 px-6 py-6 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              {label("Full name", `${id}-name`)}
              <input
                id={`${id}-name`}
                className={field("name")}
                placeholder="Jane Smith"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!show("name")}
                aria-describedby={show("name") ? `${id}-name-err` : undefined}
              />
              {err("name")}
            </div>
            <div>
              {label("Email address", `${id}-from`)}
              <input
                id={`${id}-from`}
                type="email"
                className={field("from")}
                placeholder="jane@example.com"
                autoComplete="email"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                aria-invalid={!!show("from")}
                aria-describedby={show("from") ? `${id}-from-err` : undefined}
              />
              {err("from")}
            </div>
          </div>
          <div>
            {label("Subject", `${id}-subject`)}
            <input
              id={`${id}-subject`}
              className={field("subject")}
              placeholder="e.g. Question about MP3 quality"
              maxLength={150}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              aria-invalid={!!show("subject")}
              aria-describedby={show("subject") ? `${id}-subject-err` : undefined}
            />
            {err("subject")}
          </div>
          <div>
            {label("Message", `${id}-message`)}
            <textarea
              id={`${id}-message`}
              rows={6}
              maxLength={MAX}
              className={`${field("message")} resize-y`}
              placeholder="Tell us more about your question or feedback..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={!!show("message")}
              aria-describedby={`${id}-count${show("message") ? ` ${id}-message-err` : ""}`}
            />
            <div className="mt-1 flex items-start justify-between gap-3">
              <span>{err("message")}</span>
              <span id={`${id}-count`} className="shrink-0 text-xs text-muted tabular-nums">
                {message.length} / {MAX} characters
              </span>
            </div>
          </div>

          {!email && (
            <p role="alert" className="flex items-start gap-2 rounded-xl bg-accent-soft p-3 text-sm text-fg">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
              Our contact email is being set up. Please check back soon or visit the FAQ.
            </p>
          )}

          <button type="submit" className="btn-primary w-full" disabled={!email}>
            <Send className="h-4 w-4" aria-hidden="true" /> Send Message
          </button>
          <p className="text-center text-xs text-muted">
            This opens your own email app with the message filled in — nothing is stored on our website.
          </p>
        </form>
      )}
    </section>
  );
}
