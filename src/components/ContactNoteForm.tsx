"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

const TOPICS = [
  "A role on my team",
  "Collaboration",
  "Project idea",
  "Just saying hi",
] as const;

type FormStatus = "idle" | "sending" | "sent" | "error";

/**
 * Minimal dark-ink contact form powered by FormSubmit (zero API key required).
 * Styled strictly with bottom hairline rules and sharp 90° geometry to match
 * the portfolio's editorial palette, with a pre-filled mailto fallback.
 */
export function ContactNoteForm() {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mailtoHref = `mailto:${SITE_PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || topic,
  )}&body=${encodeURIComponent(
    `From: ${email || "(your email)"}\nTopic: ${topic}\n\n${message}`,
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const cleanEmail = email.trim();
    const cleanMsg = message.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (cleanMsg.length < 4) {
      setErrorMsg("Please include a brief message.");
      return;
    }

    setErrorMsg(null);
    setStatus("sending");

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(SITE_PROFILE.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: cleanEmail,
            _replyto: cleanEmail,
            topic,
            _subject: subject.trim() || `[Portfolio] ${topic}`,
            message: cleanMsg,
            _template: "table",
            _captcha: "false",
          }),
        },
      );

      if (!res.ok) {
        throw new Error("Delivery service returned an error.");
      }

      const data = await res.json().catch(() => null);
      if (data && data.success === "false") {
        throw new Error(data.message || "Could not send message.");
      }

      setStatus("sent");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Could not reach the mail service right now.");
    }
  };

  if (status === "sent") {
    return (
      <div className="mt-14 border-t border-line-soft pt-10">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg-faint">
          Note received
        </p>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
          <p className="inline-flex items-center gap-2.5 text-[22px] font-medium tracking-[-0.025em] text-fg">
            <Check className="h-5 w-5 shrink-0 text-fg" />
            <span>Sent — thanks for reaching out.</span>
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="cursor-pointer font-mono text-[11px] text-fg-muted underline decoration-fg/30 underline-offset-[4px] transition-colors hover:text-fg"
          >
            Send another note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-12 pb-6"
      aria-label="Send a message"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        Or leave a note &mdash; it lands straight in my inbox
      </p>

      {/* Spam honeypot (hidden from visitors) */}
      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {/* Row 1: Email & Subject (sharp 90° transparent hairline text boxes) */}
      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        <label className="block">
          <span className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted">
            Your email
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-none border border-fg/22 bg-transparent px-4 py-3 text-[15px] text-fg placeholder:text-fg-faint/75 transition-colors focus:border-fg focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted">
            Subject
          </span>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Collaboration idea..."
            className="w-full rounded-none border border-fg/22 bg-transparent px-4 py-3 text-[15px] text-fg placeholder:text-fg-faint/75 transition-colors focus:border-fg focus:outline-none"
          />
        </label>
      </div>

      {/* Row 2: Topic selector (sharp 90° hairline toggles) */}
      <div className="mt-7">
        <span className="mb-2.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted">
          What&rsquo;s it about?
        </span>
        <div
          role="radiogroup"
          aria-label="Message topic"
          className="flex flex-wrap items-center gap-2.5"
        >
          {TOPICS.map((t) => {
            const active = topic === t;
            return (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTopic(t)}
                className={`cursor-pointer rounded-none border px-4 py-2 text-[13.5px] transition-colors duration-200 ${
                  active
                    ? "border-fg bg-fg font-medium text-bg"
                    : "border-fg/22 bg-transparent text-fg-muted hover:border-fg/55 hover:text-fg"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 3: Message text box */}
      <label className="mt-7 block">
        <span className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted">
          Message
        </span>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hi Mahimaa..."
          className="w-full resize-y rounded-none border border-fg/22 bg-transparent px-4 py-3 text-[15px] leading-relaxed text-fg placeholder:text-fg-faint/75 transition-colors focus:border-fg focus:outline-none"
        />
      </label>

      {/* Submit + inline validation / fallback */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex cursor-pointer items-center gap-2 rounded-none bg-fg px-6 py-3 text-[14px] font-medium text-bg transition-opacity hover:opacity-85 disabled:cursor-wait disabled:opacity-55"
        >
          <span>{status === "sending" ? "Sending\u2026" : "Send message"}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        {errorMsg && (
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <span className="text-fg-muted">{errorMsg}</span>
            {status === "error" && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1 text-fg underline decoration-fg/35 underline-offset-[4px] hover:opacity-70"
              >
                <span>Open in email app</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
