import { Link } from "../lib/router.jsx";
import { compact, initials, money, tint, tintStrong } from "../lib/format.js";

export const NICHES = [
  "Fashion & Style",
  "Tech & Gadgets",
  "Beauty & Skincare",
  "Fitness & Wellness",
  "Food & Recipes",
  "Travel",
  "Home & DIY",
  "Gaming",
  "Lifestyle",
  "Finance & Business",
  "Music",
  "Parenting & Family",
];

export const PLATFORMS = ["Instagram", "TikTok", "YouTube", "LinkedIn", "Twitch"];
export const LOCATIONS = [
  "Cape Town",
  "Johannesburg",
  "Durban",
  "Pretoria",
  "Nairobi",
  "Lagos",
  "Accra",
  "Harare",
  "Abuja",
  "Bulawayo",
  "London",
  "Remote",
];

export const COLLAB_STATUSES = ["Invited", "Negotiating", "In progress", "Delivered", "Paid"];

export function Icon({ name, size = 18 }) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </>
    ),
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    check: <path d="m4 12.5 5 5L20 6.5" />,
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    spark: (
      <>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <path d="m6.3 6.3 2.8 2.8m5.8 5.8 2.8 2.8m0-11.4-2.8 2.8m-5.8 5.8-2.8 2.8" />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    users: (
      <>
        <path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1" />
        <circle cx="9" cy="7" r="3.2" />
        <path d="M22 19v-1a4 4 0 0 0-3-3.8M16.5 4.2a3.2 3.2 0 0 1 0 5.6" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2.5" />
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
      </>
    ),
    chat: (
      <>
        <path d="M21 12a8 8 0 0 1-8 8H4l2.2-3.3A8 8 0 1 1 21 12Z" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    bolt: <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />,
  };
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || null}
    </svg>
  );
}

export function Avatar({ name, hue = 30, size = 48, square = false }) {
  return (
    <span
      className={`avatar ${square ? "avatar-square" : ""}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(140deg, ${tint(hue, 60, 90)}, ${tint(hue, 48, 74)})`,
        color: tintStrong(hue, 45, 26),
        borderRadius: square ? Math.max(10, size * 0.22) : "50%",
      }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

export function Verified({ show }) {
  if (!show) return null;
  return (
    <span className="verified" title="Verified creator">
      <Icon name="check" size={10} />
    </span>
  );
}

export function Badge({ children, tone = "neutral", dot = false }) {
  return (
    <span className={`badge badge-${tone}`}>
      {dot && <span className="badge-dot" />}
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const map = {
    Invited: "neutral",
    Negotiating: "gold",
    "In progress": "blue",
    Delivered: "green",
    Paid: "green",
  };
  return <Badge tone={map[status] || "neutral"}>{status}</Badge>;
}

export function SectionHead({ kicker, title, action, sub }) {
  return (
    <div className="section-head">
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        <h2 className="section-title">{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Skeleton({ lines = 3 }) {
  return (
    <div className="skeleton">
      {Array.from({ length: lines }).map((_, index) => (
        <span key={index} className="skeleton-line" style={{ width: `${90 - index * 14}%` }} />
      ))}
    </div>
  );
}

export function ErrorState({ message }) {
  return (
    <div className="empty">
      <p className="empty-title">Something went sideways</p>
      <p className="empty-copy">{message}</p>
    </div>
  );
}

export function EmptyState({ title, copy, action }) {
  return (
    <div className="empty">
      <p className="empty-title">{title}</p>
      {copy && <p className="empty-copy">{copy}</p>}
      {action}
    </div>
  );
}

export function CreatorCard({ creator }) {
  return (
    <Link to={`/creators/${creator.id}`} className="creator-card">
      <div className="creator-card-top">
        <Avatar name={creator.name} hue={creator.hue} size={52} />
        <div className="creator-card-id">
          <p className="creator-name">
            {creator.name} <Verified show={creator.verified} />
          </p>
          <p className="creator-handle">
            {creator.handle} · {creator.platform}
          </p>
        </div>
      </div>
      <div className="creator-tags">
        <Badge tone="accent">{creator.niche}</Badge>
        <Badge tone="neutral">{creator.location}</Badge>
      </div>
      <p className="creator-bio">{creator.bio}</p>
      <div className="creator-footer">
        <span>
          <strong>{compact(creator.followers)}</strong> followers
        </span>
        <span className="rate">
          {money(creator.rate_min)}–{money(creator.rate_max)}
        </span>
      </div>
      <div className="creator-avail">
        <span className={`avail-dot ${creator.availability.toLowerCase().startsWith("open") ? "is-open" : ""}`} />
        {creator.availability}
      </div>
    </Link>
  );
}

export function BriefCard({ brief }) {
  return (
    <Link to={`/briefs/${brief.id}`} className="brief-card">
      <div className="brief-card-head">
        <span
          className="brand-mark"
          style={{ background: tint(brief.brand_hue ?? 210, 45, 88), color: tintStrong(brief.brand_hue ?? 210) }}
        >
          {initials(brief.brand_name)}
        </span>
        <div>
          <p className="brief-brand">{brief.brand_name}</p>
          <p className="brief-meta-line">
            {brief.brand_location} · posted {brief.collab_count ?? 0} in pipeline
          </p>
        </div>
        <Badge tone={brief.status === "open" ? "green" : "neutral"}>
          {brief.status === "open" ? "Open" : "Filled"}
        </Badge>
      </div>
      <h3 className="brief-title">{brief.title}</h3>
      <p className="brief-desc">{brief.description}</p>
      <div className="brief-foot">
        <span className="brief-budget">{money(brief.budget)}</span>
        <span className="brief-timeline">
          <Icon name="clock" size={14} /> {brief.timeline}
        </span>
        <span className="brief-niche">{brief.niche}</span>
      </div>
    </Link>
  );
}

export function ScoreBar({ score }) {
  return (
    <div className="score" aria-label={`Match score ${score}%`}>
      <div className="score-track">
        <span className="score-fill" style={{ width: `${score}%` }} />
      </div>
      <span className="score-value">{score}%</span>
    </div>
  );
}

export function Field({ label, hint, error, children }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && !error && <span className="field-hint">{hint}</span>}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}
