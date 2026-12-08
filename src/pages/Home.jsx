import { Link } from "../lib/router.jsx";
import { useApi } from "../lib/api.js";
import { money, compact } from "../lib/format.js";
import { Avatar, Badge, BriefCard, CreatorCard, Icon, SectionHead } from "../components/ui.jsx";

const BRAND_POINTS = [
  ["Access to diverse creators", "Filter by niche, city, platform and budget — not by who you already know."],
  ["Streamlined project management", "One brief, one pipeline. Every creator, status and deliverable in view."],
  ["Enhanced brand visibility", "Creators publish to audiences that already trust them."],
  ["Larger audience reach", "Stack collaborations across niches instead of betting on one voice."],
];

const CREATOR_POINTS = [
  ["Expanded collaboration opportunities", "Open briefs with real budgets, posted by brands actively hiring."],
  ["Transparent communication", "Rates, timelines and deliverables agreed before the work starts."],
  ["Inspiration through community", "Ask about pricing, contracts and pitching in the forums."],
  ["Growth in your sphere of influence", "Long-term collaborations, not one-off posts."],
];

function Hero({ persona, setPersona, stats }) {
  return (
    <section className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="kicker">
            <span className="kicker-dot" /> The creator economy, connected
          </p>
          <h1 className="hero-title">
            Where brands meet the creators who{" "}
            <em>move&nbsp;people.</em>
          </h1>
          <p className="hero-sub">
            {persona === "brand"
              ? "Find vetted creators by niche, city and budget, post a brief in minutes, and track every collaboration from first invite to final invoice."
              : "Get discovered by brands that are hiring right now. Show your work, publish your rates, and run every collaboration without chasing email."}
          </p>
          <div className="hero-actions">
            <Link to={persona === "brand" ? "/creators" : "/briefs"} className="btn btn-ink">
              {persona === "brand" ? "Find a creator" : "Browse open briefs"}
              <Icon name="arrow" size={16} />
            </Link>
            <Link to="/briefs/new" className="btn btn-ghost">
              Post a brief
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>{stats?.creators ?? "—"}</strong>
              <span>vetted creators</span>
            </div>
            <div>
              <strong>{stats?.open_briefs ?? "—"}</strong>
              <span>open briefs</span>
            </div>
            <div>
              <strong>{stats ? money(stats.open_value) : "—"}</strong>
              <span>budget on the table</span>
            </div>
          </div>
          <div className="persona-notes">
            <span className="persona-notes-label">Built for both sides</span>
            <div className="persona-switch">
              <button
                type="button"
                className={persona === "brand" ? "is-on" : ""}
                onClick={() => setPersona("brand")}
              >
                I&apos;m a brand
              </button>
              <button
                type="button"
                className={persona === "creator" ? "is-on" : ""}
                onClick={() => setPersona("creator")}
              >
                I&apos;m a creator
              </button>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-card hero-card-back">
            <div className="hero-card-row">
              <Avatar name="Aisha Bello" hue={30} size={40} />
              <div>
                <p className="hero-card-name">Aisha Bello</p>
                <p className="hero-card-meta">Food & Recipes · Lagos</p>
              </div>
            </div>
            <div className="hero-card-bars">
              <span style={{ width: "86%" }} />
              <span style={{ width: "64%" }} />
              <span style={{ width: "74%" }} />
            </div>
            <p className="hero-card-foot">1.2M audience · R20K–55K</p>
          </div>

          <div className="hero-card hero-card-front">
            <div className="hero-card-row">
              <Avatar name="Thandiwe Moyo" hue={18} size={44} />
              <div>
                <p className="hero-card-name">Thandiwe Moyo</p>
                <p className="hero-card-meta">Fashion & Style · Cape Town</p>
              </div>
              <span className="hero-match">92% match</span>
            </div>
            <div className="hero-portfolio">
              <span style={{ background: "hsl(18 62% 82%)" }} />
              <span style={{ background: "hsl(38 55% 80%)" }} />
              <span style={{ background: "hsl(2 45% 80%)" }} />
              <span style={{ background: "hsl(24 35% 76%)" }} />
            </div>
            <div className="hero-card-tags">
              <Badge tone="green" dot>
                Open · 2 slots
              </Badge>
              <Badge tone="neutral">184K followers</Badge>
            </div>
          </div>

          <div className="hero-chip hero-chip-brief">
            <Icon name="briefcase" size={15} />
            <span>3 creators shortlisted</span>
          </div>
          <div className="hero-chip hero-chip-paid">
            <Icon name="check" size={15} />
            <span>Invoice paid</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home({ persona, setPersona }) {
  const stats = useApi("/api/stats");
  const creators = useApi("/api/creators");
  const briefs = useApi("/api/briefs");

  const featured = (creators.data || []).slice(0, 3);
  const openBriefs = (briefs.data || []).filter((brief) => brief.status === "open").slice(0, 3);
  const points = persona === "brand" ? BRAND_POINTS : CREATOR_POINTS;

  return (
    <>
      <Hero persona={persona} setPersona={setPersona} stats={stats.data} />

      <section className="marquee">
        <div className="shell marquee-inner">
          <span>Built for</span>
          <strong>beauty</strong>
          <span>·</span>
          <strong>fitness</strong>
          <span>·</span>
          <strong>fintech</strong>
          <span>·</span>
          <strong>food</strong>
          <span>·</span>
          <strong>gaming</strong>
          <span>·</span>
          <strong>home</strong>
          <span>·</span>
          <strong>travel</strong>
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          kicker="Discover"
          title="Creators with proof, not just follower counts."
          sub="Every profile carries niche, city, platform, rates and availability. Filter down in seconds."
          action={
            <Link to="/creators" className="text-link">
              All creators <Icon name="arrow" size={15} />
            </Link>
          }
        />
        <div className="grid grid-creators">
          {featured.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          kicker="Open briefs"
          title="Brands are hiring this week."
          sub="Real budgets, clear deliverables. Apply as a creator, or post one of your own."
          action={
            <Link to="/briefs" className="text-link">
              All briefs <Icon name="arrow" size={15} />
            </Link>
          }
        />
        <div className="grid grid-briefs">
          {openBriefs.map((brief) => (
            <BriefCard key={brief.id} brief={brief} />
          ))}
        </div>
      </section>

      <section className="section shell">
        <SectionHead
          kicker="How it works"
          title="From scouting to paid, in one pipeline."
          sub="The same object moves through discovery, brief, collaboration and payment — nothing gets lost in a DM."
        />
        <div className="steps">
          <div className="step">
            <span className="step-num">01</span>
            <h3>Discover</h3>
            <p>Search creators by niche, location, platform and rate. Check portfolio proof before you reach out.</p>
          </div>
          <div className="step">
            <span className="step-num">02</span>
            <h3>Brief</h3>
            <p>Publish a brief with budget, timeline and deliverables. Match scores rank the creators most likely to say yes.</p>
          </div>
          <div className="step">
            <span className="step-num">03</span>
            <h3>Collaborate</h3>
            <p>Move each partnership through Invited, Negotiating, In progress, Delivered and Paid — with shared visibility.</p>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="split">
          <div className="split-intro">
            <p className="kicker">Why it works</p>
            <h2 className="section-title">
              Two sides, one honest <em>market.</em>
            </h2>
            <p className="section-sub">
              {persona === "brand"
                ? "Businesses get reach they can measure and creators they can trust."
                : "Creators get briefs with budgets attached, and terms agreed before the first post."}
            </p>
            <div className="persona-switch persona-switch-lg">
              <button
                type="button"
                className={persona === "brand" ? "is-on" : ""}
                onClick={() => setPersona("brand")}
              >
                For brands
              </button>
              <button
                type="button"
                className={persona === "creator" ? "is-on" : ""}
                onClick={() => setPersona("creator")}
              >
                For creators
              </button>
            </div>
          </div>
          <div className="points">
            {points.map(([title, copy]) => (
              <div className="point" key={title}>
                <span className="point-mark">
                  <Icon name="check" size={14} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell">
        <div className="cta-band">
          <div>
            <p className="kicker kicker-light">Ready when you are</p>
            <h2>
              Post a brief, get matched, <em>start creating.</em>
            </h2>
            <p>
              The demo is live and wired to a real database — create a brief, invite a creator and
              move it through the pipeline.
            </p>
          </div>
          <div className="cta-band-actions">
            <Link to="/briefs/new" className="btn btn-paper">
              Post a brief
            </Link>
            <Link to="/collabs" className="btn btn-outline-light">
              See the pipeline
            </Link>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="mini-stats">
          <div>
            <span className="mini-stat-value">{stats ? compact(stats.open_value) : "—"}</span>
            <span className="mini-stat-label">rand in open briefs</span>
          </div>
          <div>
            <span className="mini-stat-value">{stats?.brands ?? "—"}</span>
            <span className="mini-stat-label">brands hiring</span>
          </div>
          <div>
            <span className="mini-stat-value">{stats?.collabs ?? "—"}</span>
            <span className="mini-stat-label">live collaborations</span>
          </div>
          <div>
            <span className="mini-stat-value">{stats?.threads ?? "—"}</span>
            <span className="mini-stat-label">community threads</span>
          </div>
        </div>
      </section>
    </>
  );
}
