"use client";

import { FormEvent, useState } from "react";

export function MailingListForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    const response = await fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: data.get("email"), consent: data.get("consent") === "on", website: data.get("website") }) });
    setStatus(response.ok ? "success" : "error");
    if (response.ok) form.reset();
  }

  return (
    <form className="signup-form" onSubmit={submit}>
      <label htmlFor="email">Email address</label>
      <div className="input-row"><input id="email" name="email" type="email" required placeholder="you@example.com" autoComplete="email"/><button disabled={status === "loading"}>{status === "loading" ? "Joining…" : "Join the list"}</button></div>
      <input className="honeypot" tabIndex={-1} autoComplete="off" name="website" aria-hidden="true" />
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to receive Gimme6 news and can unsubscribe at any time.</span>
      </label>
      <p className="consent">
        <span>Read the <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms of Use</a>.</span>
      </p>
      <p className={`form-status ${status}`} aria-live="polite">{status === "success" ? "You’re on the list. Welcome home." : status === "error" ? "Something went wrong. Please try again." : ""}</p>
    </form>
  );
}
