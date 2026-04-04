"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@workspace/ui/components/button";
import { CONTACT_EMAIL } from "@/lib/contact";

function openMailtoFallback(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nReply-to: ${email}\n\n${message}`,
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successKind, setSuccessKind] = useState<"sent" | "mailto">("sent");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        code?: string;
      };

      if (res.status === 503 && data.code === "EMAIL_NOT_CONFIGURED") {
        openMailtoFallback(name, email, message);
        setSuccessKind("mailto");
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setSuccessKind("sent");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      // If the API call hangs (e.g., blocked by a 3rd-party), we still want the
      // user to be able to send the message via their email client.
      openMailtoFallback(name, email, message);
      setSuccessKind("mailto");
      setStatus("success");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border bg-white p-6 dark:border-neutral-700 dark:bg-neutral-900">
      <input
        type="text"
        name="name"
        required
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className="w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-800"
      />
      <input
        type="email"
        name="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-800"
      />
      <textarea
        name="message"
        required
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell me about your project"
        rows={5}
        className="w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-neutral-700 dark:bg-neutral-800"
      />
      {status === "error" && errorMessage ? (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {errorMessage}
        </p>
      ) : null}
      {status === "success" ? (
        <p className="text-sm text-green-600 dark:text-green-400" role="status">
          {successKind === "sent" ? (
            <>Message sent. I&apos;ll get back to you soon.</>
          ) : (
            <>
              Your email app should open with a draft to {CONTACT_EMAIL}. You must click <strong>Send</strong> in
              that app — nothing is delivered until then. For automatic delivery, add{" "}
              <code className="rounded bg-muted px-1 py-0.5 text-xs">WEB3FORMS_ACCESS_KEY</code> in{" "}
              <code className="rounded bg-muted px-1 py-0.5 text-xs">.env.local</code> (see web3forms.com).
            </>
          )}
        </p>
      ) : null}
      <Button type="submit" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
