import { useMemo, useState } from "react";
import { Link } from "../lib/router.jsx";
import { useApi } from "../lib/api.js";
import { money } from "../lib/format.js";
import {
  BriefCard,
  ErrorState,
  Icon,
  NICHES,
  Skeleton,
} from "../components/ui.jsx";

export default function Briefs() {
  const { data, loading, error } = useApi("/api/briefs");
  const [niche, setNiche] = useState("");
  const [status, setStatus] = useState("open");
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (data || []).filter((brief) => {
      if (status !== "all" && brief.status !== status) return false;
      if (niche && brief.niche !== niche) return false;
      if (term) {
        const haystack = `${brief.title} ${brief.description} ${brief.brand_name}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [data, niche, status, q]);

  const openValue = (data || [])
    .filter((brief) => brief.status === "open")
    .reduce((sum, brief) => sum + brief.budget, 0);

  return (
    <section className="page-section shell">
      <div className="page-head page-head-row">
        <div>
          <p className="kicker">Open briefs</p>
          <h1 className="page-title">Work that&apos;s ready to start.</h1>
          <p className="page-sub">
            {loading ? "Loading…" : `${money(openValue)} of budget across open briefs.`} Budgets,
            deliverables and timelines are published up front.
          </p>
        </div>
        <Link to="/briefs/new" className="btn btn-accent">
          <Icon name="plus" size={16} /> Post a brief
        </Link>
      </div>

      <div className="filter-bar">
        <label className="search">
          <Icon name="search" size={17} />
          <input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search briefs, brands…"
            aria-label="Search briefs"
          />
        </label>
        <select value={niche} onChange={(event) => setNiche(event.target.value)} aria-label="Niche">
          <option value="">All niches</option>
          {NICHES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <div className="seg">
          {[
            ["open", "Open"],
            ["filled", "Filled"],
            ["all", "All"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={status === value ? "is-on" : ""}
              onClick={() => setStatus(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading && <Skeleton lines={5} />}
      {error && <ErrorState message={error} />}
      {!loading && !error && results.length === 0 && (
        <div className="empty">
          <p className="empty-title">No briefs here yet</p>
          <p className="empty-copy">Adjust the filters, or post the brief you wish existed.</p>
          <Link to="/briefs/new" className="btn btn-ink btn-sm">
            Post a brief
          </Link>
        </div>
      )}
      <div className="cards-grid grid-briefs">
        {results.map((brief) => (
          <BriefCard key={brief.id} brief={brief} />
        ))}
      </div>
    </section>
  );
}
