"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  quizSiteTypeValue,
  quizSteps,
  scoreQuizFit,
  type QuizAnswerMap,
} from "@/lib/features";
import { site, whatsappHref } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

export function SiteFitQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswerMap>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const done = step >= quizSteps.length;
  const fit = useMemo(
    () => (done ? scoreQuizFit(answers) : null),
    [answers, done],
  );

  function pickOption(value: string) {
    const current = quizSteps[step];
    setAnswers({ ...answers, [current.id]: value });
    setStep(step + 1);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fit) return;

    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const siteKind = answers.siteKind;
    const segmentOption = quizSteps[0].options.find(
      (opt) => opt.value === siteKind,
    );
    const segment = segmentOption?.segment ?? "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "quiz",
          name: data.get("name"),
          email: data.get("email"),
          organisation: data.get("organisation"),
          location: data.get("location"),
          siteType: quizSiteTypeValue(answers),
          segment,
          quizFit: fit.label,
          quizAnswers: answers,
          website: data.get("website"),
          message:
            String(data.get("message") || "").trim() ||
            `Site-fit quiz completed. Signal: ${fit.label}. Next: ${fit.nextStep}`,
        }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        code?: string;
      };

      if (!res.ok || !payload.ok) {
        if (payload.code === "UNCONFIGURED") {
          setStatus("unconfigured");
          setMessage(
            `Form delivery isn’t configured yet. WhatsApp ${site.whatsappShort} or email ${site.email}.`,
          );
          return;
        }
        setStatus("error");
        setMessage(
          payload.error ??
            `Something went wrong. WhatsApp ${site.whatsappShort}.`,
        );
        return;
      }

      setStatus("success");
      setMessage(
        "Thanks — Day 0 nurture started. Download the overview & menu, and we’ll follow up from our inbox with the rest of the sequence.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage(`Network error. WhatsApp ${site.whatsappShort}.`);
    }
  }

  if (!done) {
    const current = quizSteps[step];
    return (
      <div className="grid gap-5">
        <div className="flex flex-wrap items-center gap-3 text-sm text-ink-soft/70">
          <span>
            Step {step + 1} of {quizSteps.length}
          </span>
          <span className="h-1 w-1 rounded-full bg-royal/30" aria-hidden />
          <span>About 30 seconds</span>
        </div>
        <h3 className="font-display text-2xl font-bold text-ink">
          {current.question}
        </h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {current.options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className="rounded-xl border border-royal/15 bg-white/70 px-4 py-3 text-left text-sm font-medium text-ink transition hover:border-royal/40 hover:bg-white"
              onClick={() => pickOption(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="border-t-2 border-teal pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">
          Site signal
        </p>
        <h3 className="font-display mt-2 text-2xl font-bold text-ink">
          {fit?.label}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft/80">
          {fit?.nextStep}
        </p>
      </div>

      {status === "success" ? (
        <div className="rounded-2xl border border-teal/30 bg-teal-soft/75 px-4 py-4 text-sm text-royal-ink">
          <p className="font-semibold">Day 0 nurture started</p>
          <p className="mt-2">{message}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={site.docs.overview.href}
              className="btn btn-dark btn-sm"
              download={site.docs.overview.filename}
            >
              Download overview
            </a>
            <a
              href={site.docs.menu.href}
              className="btn btn-outline btn-sm"
              download={site.docs.menu.filename}
            >
              Download menu
            </a>
            <a href="#book-walk" className="btn btn-outline btn-sm">
              Book a site walk
            </a>
          </div>
          <button
            type="button"
            className="mt-4 text-sm font-semibold text-royal underline-offset-2 hover:underline"
            onClick={() => {
              setStep(0);
              setAnswers({});
              setStatus("idle");
              setMessage("");
            }}
          >
            Retake quiz
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4" noValidate>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="quiz-website">Website</label>
            <input
              id="quiz-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <p className="text-sm text-ink-soft/75">
            Leave your details — we’ll email you and add this lead to our CRM
            pipeline with a 14-day nurture checklist.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field">
              <label htmlFor="quiz-name">Name</label>
              <input id="quiz-name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="quiz-email">Work email</label>
              <input
                id="quiz-email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="field">
              <label htmlFor="quiz-org">Organisation</label>
              <input
                id="quiz-org"
                name="organisation"
                autoComplete="organization"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="quiz-location">Site location</label>
              <input
                id="quiz-location"
                name="location"
                placeholder="e.g. Jurong West / CBD"
                required
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="quiz-message">Anything else? (optional)</label>
            <textarea
              id="quiz-message"
              name="message"
              placeholder="Placement ideas, menu needs, decision timing…"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="btn btn-dark"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Sending…" : "Send my site fit"}
            </button>
            <a
              href={whatsappHref()}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {site.whatsappShort}
            </a>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setStep(0);
                setAnswers({});
              }}
            >
              Start over
            </button>
          </div>
          {message ? (
            <p
              role="status"
              className={`rounded-2xl px-4 py-3 text-sm ${
                status === "unconfigured"
                  ? "border border-orange/30 bg-orange/12 text-ink"
                  : "border border-red-200 bg-red-50 text-red-900"
              }`}
            >
              {message}
            </p>
          ) : null}
        </form>
      )}
    </div>
  );
}
