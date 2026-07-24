import { useState } from "react";
import type { Job } from "../data";

function Backdrop({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white shadow-card sm:rounded-2xl"
      >
        {children}
      </div>
    </div>
  );
}

export function JobModal({ job, onClose }: { job: Job; onClose: () => void }) {
  const [applied, setApplied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });

  return (
    <Backdrop onClose={onClose}>
      <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-sand-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-sand-100 text-2xl">
            {job.logo}
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-navy-900">{job.title}</h3>
            <p className="text-sm text-navy-700/70">
              {job.company} · {job.location}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-navy-700 hover:bg-sand-100"
        >
          ✕
        </button>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap gap-2 text-xs">
          {[job.type, job.seniority, job.category].map((t) => (
            <span key={t} className="rounded-md bg-sand-100 px-2.5 py-1 font-medium text-navy-700">
              {t}
            </span>
          ))}
          <span className="rounded-md bg-navy-800 px-2.5 py-1 font-semibold text-white">
            {job.salary}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-navy-700/85">{job.summary}</p>

        <h4 className="mt-6 text-sm font-bold uppercase tracking-wide text-navy-900">
          What you'll do
        </h4>
        <ul className="mt-3 space-y-2">
          {job.responsibilities.map((r) => (
            <li key={r} className="flex gap-2 text-sm text-navy-700/85">
              <span className="mt-0.5 text-gold-600">▸</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {job.tags.map((t) => (
            <span key={t} className="rounded-full border border-sand-200 px-3 py-1 text-xs text-navy-700">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-7 rounded-2xl border border-sand-200 bg-sand-50 p-5">
          {applied ? (
            <div className="text-center">
              <div className="text-3xl">✅</div>
              <p className="mt-2 font-bold text-navy-900">Application submitted</p>
              <p className="mt-1 text-sm text-navy-700/70">
                Thanks {form.name || "there"} — {job.company} typically responds within 72 hours.
              </p>
              <button
                onClick={onClose}
                className="mt-4 rounded-lg bg-navy-800 px-5 py-2 text-sm font-semibold text-white"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setApplied(true);
              }}
            >
              <h4 className="text-sm font-bold text-navy-900">Apply for this role</h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                  className="rounded-lg border border-sand-200 bg-white px-3 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email address"
                  className="rounded-lg border border-sand-200 bg-white px-3 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
                />
              </div>
              <textarea
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="Short note (optional)"
                rows={3}
                className="mt-3 w-full rounded-lg border border-sand-200 bg-white px-3 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
              />
              <button
                type="submit"
                className="mt-3 w-full rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
              >
                Submit application
              </button>
            </form>
          )}
        </div>
      </div>
    </Backdrop>
  );
}
