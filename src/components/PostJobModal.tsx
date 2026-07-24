import { useState } from "react";

export function PostJobModal({ onClose }: { onClose: () => void }) {
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    company: "",
    title: "",
    country: "UAE",
    email: "",
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white shadow-card sm:rounded-2xl"
      >
        <div className="flex items-start justify-between border-b border-sand-200 p-5">
          <div>
            <h3 className="text-lg font-extrabold text-navy-900">Post a job</h3>
            <p className="text-sm text-navy-700/70">
              Reach thousands of GCC real estate &amp; construction professionals.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 place-items-center rounded-lg text-navy-700 hover:bg-sand-100"
          >
            ✕
          </button>
        </div>

        <div className="p-5">
          {done ? (
            <div className="py-6 text-center">
              <div className="text-3xl">🎉</div>
              <p className="mt-2 font-bold text-navy-900">Listing received</p>
              <p className="mt-1 text-sm text-navy-700/70">
                Our team will verify and publish "{form.title || "your role"}" within one business day.
              </p>
              <button
                onClick={onClose}
                className="mt-4 rounded-lg bg-navy-800 px-5 py-2 text-sm font-semibold text-white"
              >
                Close
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
              className="grid gap-3"
            >
              <input
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Company name"
                className="rounded-lg border border-sand-200 px-3 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
              />
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Job title (e.g. Project Manager)"
                className="rounded-lg border border-sand-200 px-3 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
              />
              <select
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="rounded-lg border border-sand-200 px-3 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
              >
                {["UAE", "KSA", "Qatar", "Oman", "Bahrain", "Kuwait"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Work email"
                className="rounded-lg border border-sand-200 px-3 py-2.5 text-sm focus:border-navy-800 focus:outline-none"
              />
              <button
                type="submit"
                className="mt-1 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
              >
                Submit listing
              </button>
              <p className="text-center text-xs text-navy-700/50">
                First listing is free · No card required
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
