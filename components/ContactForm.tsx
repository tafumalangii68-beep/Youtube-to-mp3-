"use client";

import { Send } from "lucide-react";
import { useState } from "react";

/** Opens the visitor's email app with a pre-filled message (no backend needed). */
export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <form
      className="card space-y-4 p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        const body = `${message}\n\n— ${name}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">Your name</label>
          <input id="c-name" required className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="c-subject" className="field-label">Subject</label>
          <input id="c-subject" required className="field" value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="field-label">Message</label>
        <textarea id="c-message" required rows={6} className="field resize-y" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <button type="submit" className="btn-primary">
        <Send className="h-4 w-4" aria-hidden="true" /> Open in email app
      </button>
      <p className="text-xs text-muted" aria-live="polite">
        {sent
          ? "Your email app should now be open with your message. If nothing happened, write to us directly at the address above."
          : "This form opens your own email app — nothing is sent or stored by this website."}
      </p>
    </form>
  );
}
