"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`Contact API returned ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <label className="grid gap-2 text-[15px] font-medium">
        Name
        <input name="name" required maxLength={200} autoComplete="name" className="field" />
      </label>
      <label className="grid gap-2 text-[15px] font-medium">
        Email
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          className="field"
        />
      </label>
      <label className="grid gap-2 text-[15px] font-medium">
        Message
        <textarea name="message" required maxLength={5000} rows={6} className="field resize-y" />
      </label>
      <div>
        <button type="submit" disabled={status === "sending"} className="btn btn-solid">
          {status === "sending" ? "Sending" : "Send message"}
        </button>
      </div>
      <p role="status" className="min-h-6">
        {status === "sent" && "Thank you. Your message is on its way, and we will reply by email."}
        {status === "failed" && (
          <span className="text-[var(--danger)]">
            Your message was not sent. It is still in the form, so you can try again.
          </span>
        )}
      </p>
    </form>
  );
}
