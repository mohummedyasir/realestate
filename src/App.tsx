import { useMemo, useState } from "react";
import { JOBS, EMPLOYERS, COUNTRIES, CATEGORIES, type Job } from "./data";
import { JobModal } from "./components/JobModal";
import { PostJobModal } from "./components/PostJobModal";

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-800 text-lg">
        🏗️
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-extrabold tracking-tight text-navy-900">
          GulfBuild <span className="text-gold-600">Careers</span>
        </span>
        <span className="block text-[11px] font-medium text-navy-700/70">
          Real Estate &amp; Construction
        </span>
      </span>
    </a>
  );
}

function Header({ onPostJob }: { onPostJob: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-sand-200 bg-sand-50/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-navy-700 md:flex">
          <a href="#jobs" className="hover:text-navy-900">Browse Jobs</a>
          <a href="#employers" className="hover:text-navy-900">Employers</a>
          <a href="#how" className="hover:text-navy-900">How it works</a>
        </nav>
        <button
          onClick={onPostJob}
          className="rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-900"
        >
          Post a Job
        </button>
      </div>
    </header>
  );
}

function Hero({
  query,
  setQuery,
  country,
  setCountry,
}: {
  query: string;
  setQuery: (v: string) => void;
  country: string;
  setCountry: (v: string) => void;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 10%, #c99a3c 0, transparent 40%), radial-gradient(circle at 85% 80%, #1BB1A5 0, transparent 45%)",
        }}
      />
      <div className="container-page relative py-16 sm:py-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-sand-100">
          🌍 UAE · KSA · Qatar · Oman · Bahrain · Kuwait
        </span>
        <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
          The Gulf's job board for{" "}
          <span className="text-gold-400">real estate</span> &amp;{" "}
          <span className="text-gold-400">construction</span> talent.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-sand-100/80">
          From property consultants to project managers, engineers to facilities
          leads — find your next role with the region's top developers,
          contractors and brokerages.
        </p>

        <div className="mt-8 flex max-w-3xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-card sm:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-xl bg-sand-50 px-4">
            <span className="text-navy-700/50">🔍</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Job title, skill or company"
              className="w-full bg-transparent py-3 text-sm text-navy-900 placeholder:text-navy-700/40 focus:outline-none"
            />
          </div>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="rounded-xl bg-sand-50 px-4 py-3 text-sm font-medium text-navy-800 focus:outline-none"
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c === "All" ? "All countries" : c}
              </option>
            ))}
          </select>
          <a
            href="#jobs"
            className="grid place-items-center rounded-xl bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
          >
            Search
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          {[
            ["1,200+", "Live vacancies"],
            ["350+", "Hiring employers"],
            ["6", "GCC markets"],
            ["72h", "Avg. response"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-2xl font-extrabold text-white">{n}</div>
              <div className="text-xs font-medium uppercase tracking-wide text-sand-100/60">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryPills({
  active,
  onChange,
}: {
  active: string;
  onChange: (c: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((c) => {
        const on = active === c;
        return (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              on
                ? "bg-navy-800 text-white"
                : "border border-sand-200 bg-white text-navy-700 hover:border-navy-800/30"
            }`}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}

function JobCard({ job, onOpen }: { job: Job; onOpen: (j: Job) => void }) {
  return (
    <button
      onClick={() => onOpen(job)}
      className="group flex w-full flex-col rounded-2xl border border-sand-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-navy-800/20 hover:shadow-card"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-sand-100 text-xl">
            {job.logo}
          </span>
          <div>
            <div className="font-semibold text-navy-900 group-hover:text-navy-700">
              {job.title}
            </div>
            <div className="text-sm text-navy-700/70">{job.company}</div>
          </div>
        </div>
        {job.featured && (
          <span className="rounded-full bg-gold-500/15 px-2.5 py-1 text-[11px] font-semibold text-gold-600">
            Featured
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <span className="rounded-md bg-sand-100 px-2 py-1 font-medium text-navy-700">
          📍 {job.location}
        </span>
        <span className="rounded-md bg-sand-100 px-2 py-1 font-medium text-navy-700">
          {job.type}
        </span>
        <span className="rounded-md bg-sand-100 px-2 py-1 font-medium text-navy-700">
          {job.seniority}
        </span>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-navy-700/75">{job.summary}</p>

      <div className="mt-4 flex items-center justify-between border-t border-sand-200 pt-3">
        <span className="text-sm font-semibold text-navy-900">{job.salary}</span>
        <span className="text-xs text-navy-700/60">{job.posted}</span>
      </div>
    </button>
  );
}

function Employers() {
  return (
    <section id="employers" className="border-y border-sand-200 bg-white py-16">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">
              Hiring right now
            </h2>
            <p className="mt-1 text-navy-700/70">
              Leading developers, contractors and consultancies across the GCC.
            </p>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {EMPLOYERS.map((e) => (
            <div
              key={e.name}
              className="flex items-center gap-3 rounded-xl border border-sand-200 bg-sand-50 p-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white text-xl shadow-sm">
                {e.logo}
              </span>
              <div className="min-w-0">
                <div className="truncate font-semibold text-navy-900">{e.name}</div>
                <div className="truncate text-xs text-navy-700/60">{e.sector}</div>
                <div className="text-xs font-semibold text-gold-600">
                  {e.openings} openings
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: "📝",
      title: "Create your profile",
      body: "Upload your CV and highlight your GCC project experience, certifications (RERA, PMP, LEED) and visa status.",
    },
    {
      icon: "🎯",
      title: "Get matched",
      body: "We surface roles that fit your discipline, seniority and preferred market — from Dubai to NEOM.",
    },
    {
      icon: "🤝",
      title: "Apply & get hired",
      body: "Apply in one click and hear back fast. Employers on GulfBuild respond within 72 hours on average.",
    },
  ];
  return (
    <section id="how" className="py-16">
      <div className="container-page">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-navy-900">
          How GulfBuild works
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-2xl border border-sand-200 bg-white p-6 shadow-sm"
            >
              <span className="absolute right-5 top-5 text-sm font-bold text-sand-200">
                0{i + 1}
              </span>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-navy-800 text-2xl">
                {s.icon}
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm text-navy-700/75">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ onPostJob }: { onPostJob: () => void }) {
  return (
    <footer className="bg-navy-900 text-sand-100">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-lg">
                🏗️
              </span>
              <span className="text-[15px] font-extrabold text-white">
                GulfBuild <span className="text-gold-400">Careers</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-sand-100/70">
              The Gulf's dedicated marketplace for real estate, property and
              construction careers. Built for the region's builders.
            </p>
            <button
              onClick={onPostJob}
              className="mt-5 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 transition hover:bg-gold-400"
            >
              Post a Job
            </button>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Candidates</div>
            <ul className="mt-3 space-y-2 text-sm text-sand-100/70">
              <li><a href="#jobs" className="hover:text-white">Browse jobs</a></li>
              <li><a href="#how" className="hover:text-white">How it works</a></li>
              <li><a href="#jobs" className="hover:text-white">Salary guide</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Employers</div>
            <ul className="mt-3 space-y-2 text-sm text-sand-100/70">
              <li><a href="#employers" className="hover:text-white">Hiring solutions</a></li>
              <li><a href="#employers" className="hover:text-white">Featured listings</a></li>
              <li><a href="#employers" className="hover:text-white">Pricing</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sand-100/50 sm:flex-row">
          <span>© {new Date().getFullYear()} GulfBuild Careers · Business Umbrella Group</span>
          <span>Dubai · Riyadh · Doha</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("All");
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<Job | null>(null);
  const [postOpen, setPostOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOBS.filter((j) => {
      const matchesCountry = country === "All" || j.country === country;
      const matchesCat = category === "All" || j.category === category;
      const matchesQuery =
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCountry && matchesCat && matchesQuery;
    }).sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [query, country, category]);

  return (
    <div id="top">
      <Header onPostJob={() => setPostOpen(true)} />
      <Hero
        query={query}
        setQuery={setQuery}
        country={country}
        setCountry={setCountry}
      />

      <section id="jobs" className="py-16">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">
                Latest vacancies
              </h2>
              <p className="mt-1 text-navy-700/70">
                {filtered.length} role{filtered.length === 1 ? "" : "s"}
                {country !== "All" ? ` in ${country}` : " across the Gulf"}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <CategoryPills active={category} onChange={setCategory} />
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-sand-200 bg-white p-12 text-center">
              <div className="text-4xl">🔍</div>
              <p className="mt-3 font-semibold text-navy-900">No roles match your search</p>
              <p className="mt-1 text-sm text-navy-700/70">
                Try a different keyword, country or category.
              </p>
              <button
                onClick={() => {
                  setQuery("");
                  setCountry("All");
                  setCategory("All");
                }}
                className="mt-4 rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} onOpen={setActive} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Employers />
      <HowItWorks />
      <Footer onPostJob={() => setPostOpen(true)} />

      {active && <JobModal job={active} onClose={() => setActive(null)} />}
      {postOpen && <PostJobModal onClose={() => setPostOpen(false)} />}
    </div>
  );
}
