"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/dict";

type Props = {
  locale: Locale;
  recipient: string;
  kind: "contact" | "reservation";
  masterclass?: string;
};

export default function InquiryForm({
  locale,
  recipient,
  kind,
  masterclass,
}: Props) {
  const t = getDict(locale).forms;
  const [status, setStatus] = useState<"idle" | "missing-recipient" | "opened">(
    "idle",
  );
  const isReservation = kind === "reservation";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recipient.trim()) {
      setStatus("missing-recipient");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const subject = isReservation
      ? `${t.reservationSubject} - ${masterclass ?? ""}`
      : `${t.contactSubject} - ${formData.get("subject")}`;
    const lines = isReservation
      ? [
          `${t.masterclass}: ${masterclass ?? ""}`,
          `${t.name}: ${formData.get("name")}`,
          `${t.email}: ${formData.get("email")}`,
          `${t.phone}: ${formData.get("phone")}`,
          `${t.country}: ${formData.get("country")}`,
          `${t.participants}: ${formData.get("participants")}`,
          `${t.message}: ${formData.get("message") || t.notProvided}`,
        ]
      : [
          `${t.name}: ${formData.get("name")}`,
          `${t.email}: ${formData.get("email")}`,
          `${t.phone}: ${formData.get("phone") || t.notProvided}`,
          `${t.subject}: ${formData.get("subject")}`,
          `${t.message}: ${formData.get("message")}`,
        ];
    const mailto = `mailto:${recipient.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

    window.location.href = mailto;
    setStatus("opened");
  }

  const fieldClass =
    "mt-2 min-h-12 w-full rounded-xl border border-line bg-white px-4 text-ink";
  const labelClass = "block text-sm font-semibold text-ink";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 sm:p-8"
    >
      {isReservation && masterclass && (
        <div className="rounded-xl bg-veil p-4">
          <div className="text-sm font-semibold uppercase tracking-wider text-muted">
            {t.masterclass}
          </div>
          <div className="mt-1 font-semibold text-night">{masterclass}</div>
        </div>
      )}

      <label className={labelClass}>
        {t.name} *
        <input
          className={fieldClass}
          name="name"
          type="text"
          autoComplete="name"
          required
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          {t.email} *
          <input
            className={fieldClass}
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </label>
        <label className={labelClass}>
          {t.phone} {isReservation && "*"}
          <input
            className={fieldClass}
            name="phone"
            type="tel"
            autoComplete="tel"
            required={isReservation}
          />
        </label>
      </div>

      {isReservation ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>
            {t.country} *
            <input
              className={fieldClass}
              name="country"
              type="text"
              autoComplete="country-name"
              required
            />
          </label>
          <label className={labelClass}>
            {t.participants} *
            <input
              className={fieldClass}
              name="participants"
              type="number"
              min="1"
              defaultValue="1"
              required
            />
          </label>
        </div>
      ) : (
        <label className={labelClass}>
          {t.subject} *
          <input
            className={fieldClass}
            name="subject"
            type="text"
            required
          />
        </label>
      )}

      <label className={labelClass}>
        {t.message} {isReservation ? "" : "*"}
        <textarea
          className={`${fieldClass} min-h-32 py-3`}
          name="message"
          required={!isReservation}
          rows={4}
        />
      </label>

      <button className="btn btn-primary self-start" type="submit">
        {isReservation ? t.submitReservation : t.submitContact}
      </button>

      <p aria-live="polite" className="text-sm text-muted">
        {status === "missing-recipient" && (
          <span role="alert" className="text-warn">
            {t.recipientMissing}
          </span>
        )}
        {status === "opened" && t.mailAppOpened}
        {status === "idle" && !recipient.trim() && t.recipientNotConfigured}
      </p>
    </form>
  );
}
