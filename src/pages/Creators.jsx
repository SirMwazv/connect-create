import { useMemo, useState } from "react";
import { useApi } from "../lib/api.js";
import { CreatorCard, ErrorState, Icon, LOCATIONS, NICHES, PLATFORMS, Skeleton } from "../components/ui.jsx";

export default function Creators() {
  const { data, loading, error } = useApi("/api/creators");
  const [q, setQ] = useState("");
  const [niche, setNiche] = useState("");
  const [platform, setPlatform] = useState("");
  const [location, setLocation] = useState("");
  const [maxRate, setMaxRate] = useState(60000);
  const [sort, setSort] = useState("followers");
  const [openOnly, setOpenOnly] = useState(false);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = (data || []).filter((creator) => {
      if (term) {
        const haystack = `${creator.name} ${creator.handle} ${creator.bio} ${creator.niche}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      if (niche && creator.niche !== niche) return false;
      if (platform && creator.platform !== platform) return false;
      if (location && creator.location !== location) return false;
      if (creator.rate_min > maxRate) return false;
      if (openOnly && !creator.availability.toLowerCase().startsWith("open")) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "rate-low") return a.rate_min - b.rate_min;
      if (sort === "rate-high") return b.rate_max - a.rate_max;
      if (sort === "name") return a.name.localeCompare(b.name);
      return b.followers - a.followers;
    });
  }, [data, q, niche, platform, location, maxRate, sort, openOnly]);

  const reset = () => {
    setQ("");
    setNiche("");
    setPlatform("");
    setLocation("");
    setMaxRate(60000);
    setOpenOnly(false);
    setSort("followers");
  };

  const filterCount = [niche, platform, location].filter(Boolean).length + (openOnly ? 1 : 0) + (q ? 1 : 0);

  return (
    <section className="section shell">
      <div className="page-head">
        <p className="kicker">Discover</p>
        <h1 className="page-title">Creators who can carry your brand.</h1>
        <p className="page-sub">
          Filter {loading ? "…" : (data || []).length} profiles by niche, city, platform and rate.
          Rates are per deliverable and shown up front.
        </p>
      </div>

      <div className="filter-bar">
        <label className="search">
          <Icon name="search" size={17} />
          <input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search names, bios, niches…"
            aria-label="Search creators"
          />
          {q && (
            <button type="button" className="search-clear" onClick={() => setQ("")} aria-label="Clear search">
              <Icon name="close" size={14} />
            </button>
          )}
        </label>
        <select value={niche} onChange={(event) => setNiche(event.target.value)} aria-label="Niche">
          <option value="">All niches</option>
          {NICHES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select value={location} onChange={(event) => setLocation(event.target.value)} aria-label="Location">
          <option value="">Anywhere</option>
          {LOCATIONS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select value={platform} onChange={(event) => setPlatform(event.target.value)} aria-label="Platform">
          <option value="">All platforms</option>
          {PLATFORMS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort">
          <option value="followers">Most followers</option>
          <option value="rate-low">Lowest rate</option>
          <option value="rate-high">Highest rate</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      <div className="filter-sub">
        <label className="slider">
          <span>Rate ceiling {new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 0 }).format(maxRate)}</span>
          <input
            type="range"
            min="2500"
            max="60000"
            step="2500"
            value={maxRate}
            onChange={(event) => setMaxRate(Number(event.target.value))}
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={openOnly}
            onChange={(event) => setOpenOnly(event.target.checked)}
          />
          Available now
        </label>
        <span className="result-count">
          {results.length} creator{results.length === 1 ? "" : "s"}
          {filterCount > 0 && (
            <button type="button" className="link-button" onClick={reset}>
              Reset {filterCount} filter{filterCount === 1 ? "" : "s"}
            </button>
          )}
        </span>
      </div>

      {loading && (
        <div className="grid grid-creators">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="creator-card" key={index}>
              <Skeleton lines={3} />
            </div>
          ))}
        </div>
      )}
      {error && <ErrorState message={error} />}
      {!loading && !error && results.length === 0 && (
        <div className="empty">
          <p className="empty-title">No creators match those filters</p>
          <p className="empty-copy">Try a broader niche, a higher rate ceiling, or clear the search.</p>
          <button type="button" className="btn btn-ink btn-sm" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
      {!loading && results.length > 0 && (
        <div className="grid grid-creators">
          {results.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      )}
    </section>
  );
}
