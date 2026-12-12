"use client";

import { type FormEvent, useState } from "react";

export function DeleteForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    setPending(true);
    setStatus("");

    try {
      const response = await fetch("/api/delete-data", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("Your deletion request was received.");
      form.reset();
    } catch {
      setStatus("We couldn’t record your request. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="delete-form" onSubmit={submit}>
      <label htmlFor="delete-email">Email address used to join the list</label>
      <div className="input-row">
        <input id="delete-email" name="email" type="email" autoComplete="email" required />
        <button disabled={pending}>{pending ? "Submitting…" : "Request deletion"}</button>
      </div>
      <p className="form-status" aria-live="polite">{status}</p>
    </form>
  );
}
