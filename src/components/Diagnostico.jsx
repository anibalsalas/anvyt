"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import StatusBadge from "@/components/ui/StatusBadge";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { evaluate, buildMessage } from "@/lib/diagnostico.mjs";

/**
 * Cuestionario paso a paso. Todo ocurre en el navegador: no se guarda ni se envía nada
 * salvo que la persona pulse el botón de WhatsApp. Recibe solo los datos que muestra.
 */
export default function Diagnostico({ d, solutions, products, newTabHint, govtechHref }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const headingRef = useRef(null);
  const firstRender = useRef(true);

  const total = d.questions.length;
  const q = d.questions[step];

  // Al cambiar de paso, el foco va al título nuevo (lectores de pantalla y teclado).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, done]);

  const value = answers[q?.id];
  const hasValue = q?.type === "multi" ? (value ?? []).length > 0 : Boolean(value);

  function toggle(optionValue) {
    setError(false);
    setAnswers((prev) => {
      if (q.type !== "multi") return { ...prev, [q.id]: optionValue };
      const list = prev[q.id] ?? [];
      return { ...prev, [q.id]: list.includes(optionValue) ? list.filter((v) => v !== optionValue) : [...list, optionValue] };
    });
  }

  function next() {
    if (!hasValue) return setError(true);
    if (step < total - 1) setStep(step + 1);
    else setDone(true);
  }

  function restart() {
    setAnswers({});
    setStep(0);
    setDone(false);
    setError(false);
  }

  if (done) {
    const result = evaluate(answers, solutions);
    const level = d.result.levels[result.level];
    const message = buildMessage({
      intro: d.result.messageIntro,
      levelLabel: d.result.messageLevel,
      levelTitle: level.title,
      questions: d.questions,
      answers,
    });
    return (
      <div className="rounded-2xl border border-carbon/10 bg-white p-6 shadow-sm sm:p-10">
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-3xl font-bold text-carbon focus:outline-none">
          {d.result.title}
        </h2>
        <div className="mt-6 rounded-xl bg-ink p-6 text-white">
          <p className="text-sm text-white/70">{d.result.levelLabel}</p>
          <p className="mt-1 font-display text-2xl font-bold text-brand">{level.title}</p>
          <p className="mt-2 leading-relaxed text-white/80">{level.text}</p>
        </div>

        <h3 className="mt-10 font-display text-xl font-bold text-carbon">{d.result.opportunitiesLabel}</h3>
        {result.solutions.length === 0 ? (
          <p className="mt-3 text-carbon/75">{d.result.noOpportunities}</p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {result.solutions.map((slug) => {
              const sol = solutions.find((s) => s.slug === slug);
              return (
                <li key={slug}>
                  <Link
                    href={sol.href}
                    className="group flex h-full items-start justify-between gap-2 rounded-xl border border-carbon/10 p-4 font-semibold text-carbon transition-colors hover:border-accent-deep/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-deep"
                  >
                    {sol.title}
                    <ArrowIcon className="mt-1 h-4 w-4 text-accent-deep" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {result.products.length > 0 && (
          <>
            <h3 className="mt-8 font-display text-lg font-bold text-carbon">{d.result.productsLabel}</h3>
            <ul className="mt-3 flex flex-wrap gap-3">
              {result.products.map((slug) => {
                const p = products[slug];
                return (
                  <li key={slug}>
                    <Link href={p.href} className="inline-flex items-center gap-2 rounded-full border border-carbon/15 py-1.5 pl-4 pr-2 text-sm font-semibold text-carbon hover:border-accent-deep/40">
                      {p.name}
                      <StatusBadge status={p.status} label={p.statusLabel} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </>
        )}

        {result.isPublic && (
          <p className="mt-8 rounded-xl border border-accent-deep/30 bg-mist p-4 text-sm text-carbon/80">
            {d.result.publicNote}{" "}
            <Link href={govtechHref} className="font-semibold text-accent-deep underline underline-offset-4">
              {d.result.publicLink}
            </Link>
          </p>
        )}

        <p className="mt-8 text-sm text-carbon/65">{d.result.disclaimer}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <WhatsAppCTA tone="light" size="lg" label={d.result.cta} message={message} hint={newTabHint} track="diagnostico" />
          <button type="button" onClick={restart} className="py-2 font-semibold text-accent-deep underline underline-offset-4">
            {d.restart}
          </button>
        </div>
        <p className="mt-3 text-sm text-carbon/65">{d.result.ctaHint}</p>
      </div>
    );
  }

  const progress = ((step + 1) / total) * 100;
  const InputType = q.type === "multi" ? "checkbox" : "radio";

  return (
    <div className="rounded-2xl border border-carbon/10 bg-white p-6 shadow-sm sm:p-10">
      <p className="text-sm font-semibold text-accent-deep">
        {d.stepLabel.replace("{current}", String(step + 1)).replace("{total}", String(total))}
      </p>
      <div aria-hidden="true" className="mt-3 h-1 overflow-hidden rounded-full bg-mist">
        <div className="h-full rounded-full bg-accent-deep transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      <fieldset className="mt-8" aria-describedby={error ? "diag-error" : undefined}>
        <legend className="w-full">
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-bold text-carbon focus:outline-none sm:text-3xl">
            {q.title}
          </h2>
          {q.type === "multi" && <span className="mt-2 block text-sm text-carbon/70">{d.multiHint}</span>}
        </legend>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {q.options.map((o) => {
            const checked = q.type === "multi" ? (value ?? []).includes(o.value) : value === o.value;
            return (
              <label
                key={o.value}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-deep ${
                  checked ? "border-accent-deep bg-accent-deep/5" : "border-carbon/15 hover:border-carbon/30"
                }`}
              >
                <input
                  type={InputType}
                  name={q.id}
                  value={o.value}
                  checked={checked}
                  onChange={() => toggle(o.value)}
                  className="h-4 w-4 shrink-0 accent-[rgb(var(--color-accent-deep))]"
                />
                <span className="text-carbon">{o.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p id="diag-error" role="alert" className="mt-4 text-sm font-semibold text-red-700">
          {d.required}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep(step - 1)}
          disabled={step === 0}
          className="inline-flex items-center gap-2 py-2 font-semibold text-carbon/80 disabled:invisible"
        >
          <ArrowIcon direction="left" />
          {d.back}
        </button>
        <button
          type="button"
          onClick={next}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-carbon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-deep"
        >
          {step === total - 1 ? d.seeResult : d.next}
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
}
