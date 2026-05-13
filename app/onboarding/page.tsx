"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

const TIMELINE_OPTIONS = [
  { value: "under-1", label: "Less than 1 year" },
  { value: "1-3", label: "1–3 years" },
  { value: "3-5", label: "3–5 years" },
  { value: "5-10", label: "5–10 years" },
  { value: "10+", label: "10+ years" },
] as const;

const DATA_STEP_COUNT = 6;

type FormState = {
  age: string;
  bankroll: string;
  monthlyAmount: string;
  goals: string;
  riskTolerance: number;
  timeline: string;
};

const initialForm: FormState = {
  age: "",
  bankroll: "",
  monthlyAmount: "",
  goals: "",
  riskTolerance: 3,
  timeline: "",
};

function parseMoney(value: string): number | null {
  const n = Number.parseFloat(value.replace(/,/g, "").trim());
  return Number.isFinite(n) ? n : null;
}

function parseAge(value: string): number | null {
  const n = Number.parseInt(value.trim(), 10);
  return Number.isFinite(n) ? n : null;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState<string | null>(null);

  const progressFraction = useMemo(() => {
    if (step >= DATA_STEP_COUNT) return 1;
    return (step + 1) / DATA_STEP_COUNT;
  }, [step]);

  const timelineLabel = useMemo(() => {
    const opt = TIMELINE_OPTIONS.find((o) => o.value === form.timeline);
    return opt?.label ?? "—";
  }, [form.timeline]);

  const riskLabel = useMemo(() => {
    const labels = [
      "Very conservative",
      "Conservative",
      "Balanced",
      "Growth-oriented",
      "Aggressive",
    ];
    return labels[form.riskTolerance - 1] ?? "";
  }, [form.riskTolerance]);

  function validateCurrentStep(): string | null {
    switch (step) {
      case 0: {
        const age = parseAge(form.age);
        if (age === null) return "Enter a valid age.";
        if (age <= 0) return "Age must be a positive number.";
        if (age > 120) return "Please enter a realistic age.";
        return null;
      }
      case 1: {
        const b = parseMoney(form.bankroll);
        if (b === null) return "Enter a valid bankroll amount.";
        if (b < 0) return "Bankroll cannot be negative.";
        return null;
      }
      case 2: {
        const m = parseMoney(form.monthlyAmount);
        if (m === null) return "Enter a valid monthly amount.";
        if (m < 0) return "Monthly amount cannot be negative.";
        return null;
      }
      case 3: {
        if (!form.goals.trim()) return "Describe at least one investing goal.";
        if (form.goals.trim().length < 10)
          return "Add a bit more detail so we can personalize your plan.";
        return null;
      }
      case 4:
        return null;
      case 5: {
        if (!form.timeline) return "Choose an investing timeline.";
        return null;
      }
      default:
        return null;
    }
  }

  function goNext() {
    const err = validateCurrentStep();
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setStep((s) => Math.min(s + 1, DATA_STEP_COUNT));
  }

  function goBack() {
    setError(null);
    setStep((s) => Math.max(s - 1, 0));
  }

  function handleFinish() {
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center px-4 py-10 sm:py-14">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]"
      />

      <div className="relative w-full max-w-lg">
        <header className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Profile setup
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Build your investing profile
          </h1>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            A few calm questions so your coach can stay relevant to you.
          </p>
        </header>

        {step < DATA_STEP_COUNT && (
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs text-zinc-500">
              <span>
                Step {step + 1} of {DATA_STEP_COUNT}
              </span>
              <span>{Math.round(progressFraction * 100)}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800/80 ring-1 ring-white/5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-700 to-emerald-500 transition-[width] duration-500 ease-out"
                style={{ width: `${progressFraction * 100}%` }}
              />
            </div>
          </div>
        )}

        <div
          className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 shadow-xl shadow-black/40 ring-1 ring-white/[0.04] backdrop-blur-sm transition-shadow duration-300 sm:p-8"
          key={step}
        >
          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-500/25 bg-red-950/40 px-4 py-3 text-sm text-red-200"
            >
              {error}
            </div>
          )}

          {step === 0 && (
            <StepShell
              title="How old are you?"
              subtitle="Used for horizon-appropriate guidance only."
            >
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-400">
                  Age
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  autoFocus
                  placeholder="e.g. 34"
                  value={form.age}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, age: e.target.value }))
                  }
                  className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/60 px-4 py-3 text-lg text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-600/60 focus:ring-2 focus:ring-emerald-600/20"
                />
              </label>
            </StepShell>
          )}

          {step === 1 && (
            <StepShell
              title="What is your investable bankroll?"
              subtitle="Cash or investments you would allocate to this plan."
            >
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-400">
                  Total bankroll (USD)
                </span>
                <input
                  type="text"
                  inputMode="decimal"
                  autoFocus
                  placeholder="e.g. 25000"
                  value={form.bankroll}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, bankroll: e.target.value }))
                  }
                  className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/60 px-4 py-3 text-lg text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-600/60 focus:ring-2 focus:ring-emerald-600/20"
                />
              </label>
            </StepShell>
          )}

          {step === 2 && (
            <StepShell
              title="How much can you invest each month?"
              subtitle="Rough estimate is fine. You can change this later."
            >
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-400">
                  Monthly amount (USD)
                </span>
                <input
                  type="text"
                  inputMode="decimal"
                  autoFocus
                  placeholder="e.g. 500"
                  value={form.monthlyAmount}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, monthlyAmount: e.target.value }))
                  }
                  className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950/60 px-4 py-3 text-lg text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-600/60 focus:ring-2 focus:ring-emerald-600/20"
                />
              </label>
            </StepShell>
          )}

          {step === 3 && (
            <StepShell
              title="What are your investing goals?"
              subtitle="Examples: retirement, house down payment, passive income."
            >
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-400">
                  Your goals
                </span>
                <textarea
                  rows={5}
                  autoFocus
                  placeholder="I want to grow long-term wealth while keeping volatility manageable…"
                  value={form.goals}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, goals: e.target.value }))
                  }
                  className="w-full resize-y rounded-xl border border-zinc-700/80 bg-zinc-950/60 px-4 py-3 text-base text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-600/60 focus:ring-2 focus:ring-emerald-600/20"
                />
              </label>
            </StepShell>
          )}

          {step === 4 && (
            <StepShell
              title="Risk tolerance"
              subtitle="1 is very conservative; 5 is willing to accept more volatility."
            >
              <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/40 px-4 py-5">
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-3xl font-semibold tabular-nums text-white">
                      {form.riskTolerance}
                      <span className="text-lg font-normal text-zinc-500">
                        /5
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-zinc-400">{riskLabel}</p>
                  </div>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={form.riskTolerance}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      riskTolerance: Number(e.target.value),
                    }))
                  }
                  className="slider-thumb h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-800 accent-emerald-500 transition hover:accent-emerald-400"
                />
                <div className="mt-2 flex justify-between text-xs text-zinc-600">
                  <span>Lower risk</span>
                  <span>Higher risk</span>
                </div>
              </div>
            </StepShell>
          )}

          {step === 5 && (
            <StepShell
              title="Investing timeline"
              subtitle="When do you mainly need this capital to work for you?"
            >
              <div className="grid gap-2">
                {TIMELINE_OPTIONS.map((opt) => {
                  const selected = form.timeline === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        setForm((f) => ({ ...f, timeline: opt.value }))
                      }
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition duration-200 ${
                        selected
                          ? "border-emerald-600/50 bg-emerald-950/35 text-emerald-100 ring-1 ring-emerald-600/25"
                          : "border-zinc-800 bg-zinc-950/40 text-zinc-300 hover:border-zinc-600 hover:bg-zinc-900/60"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </StepShell>
          )}

          {step === DATA_STEP_COUNT && (
            <div className="transition-opacity duration-300">
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Review your profile
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Everything below is only on this device until you connect
                storage.
              </p>
              <dl className="mt-8 space-y-4">
                <SummaryRow label="Age" value={form.age ? `${form.age}` : "—"} />
                <SummaryRow
                  label="Bankroll"
                  value={
                    form.bankroll
                      ? `$${Number.parseFloat(form.bankroll.replace(/,/g, "")).toLocaleString()}`
                      : "—"
                  }
                />
                <SummaryRow
                  label="Monthly investing"
                  value={
                    form.monthlyAmount
                      ? `$${Number.parseFloat(form.monthlyAmount.replace(/,/g, "")).toLocaleString()}`
                      : "—"
                  }
                />
                <SummaryRow
                  label="Goals"
                  value={form.goals.trim() || "—"}
                  multiline
                />
                <SummaryRow
                  label="Risk tolerance"
                  value={`${form.riskTolerance}/5 — ${riskLabel}`}
                />
                <SummaryRow label="Timeline" value={timelineLabel} />
              </dl>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {step > 0 && step <= DATA_STEP_COUNT ? (
              <button
                type="button"
                onClick={goBack}
                className="w-full rounded-xl border border-zinc-700/80 bg-transparent px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-800/40 hover:text-white sm:w-auto"
              >
                Back
              </button>
            ) : (
              <span className="hidden sm:block" aria-hidden />
            )}

            {step < DATA_STEP_COUNT ? (
              <button
                type="button"
                onClick={goNext}
                className="w-full rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-500 active:scale-[0.98] sm:ml-auto sm:w-auto"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="w-full rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-emerald-500 active:scale-[0.98] sm:ml-auto sm:w-auto"
              >
                Continue
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-600">
          Not financial advice. For education and planning only.
        </p>
      </div>
    </div>
  );
}

function StepShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="transition-opacity duration-300">
      <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
        {title}
      </h2>
      <p className="mt-2 text-sm text-zinc-400">{subtitle}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  multiline,
}: {
  label: string;
  value: string;
  multiline?: boolean;
}) {
  return (
    <div className="rounded-xl border border-zinc-800/60 bg-zinc-950/30 px-4 py-3 transition hover:border-zinc-700/80">
      <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">
        {label}
      </dt>
      <dd
        className={`mt-1 text-sm text-zinc-100 ${multiline ? "whitespace-pre-wrap" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}
