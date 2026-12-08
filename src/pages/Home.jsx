import { Link } from "../lib/router.jsx";
import { useApi } from "../lib/api.js";
import { initials, money, tint, tintStrong } from "../lib/format.js";
import { Icon } from "../components/ui.jsx";

function CreatorRow({ creator }) {
  return (
    <div className="cc-row">
      <span
        className="cc-ava"
        style={{
          background: tint(creator.hue, 55, 90),
          color: tintStrong(creator.hue, 45, 28),
        }}
        aria-hidden="true"
      >
        {initials(creator.name)}
      </span>
      <div className="cc-row__id">
        <b>{creator.name}</b>
        <small>
          {creator.niche} · {creator.location}
        </small>
      </div>
      <span className="cc-row__rate">
        {money(creator.rate_min)}–{money(creator.rate_max)}
      </span>
      <span className={`cc-chip ${creator.availability.toLowerCase().startsWith("open") ? "cc-chip--ok" : ""}`}>
        {creator.availability}
      </span>
    </div>
  );
}

export default function Home() {
  const stats = useApi("/api/stats");
  const creators = useApi("/api/creators");
  const brief = useApi("/api/briefs/brf_nhaka");
  const threads = useApi("/api/threads");

  const list = creators.data || [];
  const heroCreators = list.slice(0, 4);
  const appCreators = list.slice(0, 6);
  const matches = (brief.data?.matches || []).slice(0, 4);
  const briefTitle = brief.data?.title || "December barrier-repair campaign";
  const briefBudget = brief.data?.budget ?? 4500;
  const briefBrand = brief.data?.brand_name || "Nhaka Skincare";

  const openValue = stats.data ? money(stats.data.open_value) : "$25,200";
  const creatorCount = stats.data?.creators ?? 15;
  const openBriefs = stats.data?.open_briefs ?? 6;

  return (
    <>
      <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">Creator marketplace in Zimbabwe</h1>
              <p className="hero__lead">
                Post a brief in minutes, compare creators by niche, city and USD rate, and track
                each collaboration from invite to paid invoice.
              </p>
              <div className="btn-row">
                <Link className="btn btn--primary" to="/briefs/new">
                  Post a brief
                </Link>
                <Link className="btn btn--secondary" to="/creators">
                  Find a creator
                </Link>
              </div>
              <p className="hero__proof">
                {creatorCount} creators and {openValue} in open briefs across Zimbabwe.
              </p>
            </div>

            <div
              className="hero__art span-6 start-7"
              role="img"
              aria-label="Connect&Create's creator list showing rates and availability, with a shortlist card over it"
            >
              <div className="ly-piece ly-piece--main cc-win ui" aria-hidden="true">
                <div className="cc-win__bar">
                  <span className="cc-win__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>Connect&amp;Create · Creators</span>
                </div>
                <div className="cc-win__body">
                  <div className="cc-win__side">
                    <span className="is-on">Creators</span>
                    <span>Briefs</span>
                    <span>Pipeline</span>
                    <span>Community</span>
                    <span className="cc-win__side-label">Filters</span>
                    <span>Harare</span>
                    <span>USD rates</span>
                  </div>
                  <div className="cc-win__main">
                    <div className="cc-win__head">
                      <h4>Creators</h4>
                      <span className="cc-chip">{creatorCount} profiles</span>
                    </div>
                    <div className="cc-search">Search niche, city or rate…</div>
                    <div className="cc-rows">
                      {heroCreators.map((creator) => (
                        <CreatorRow creator={creator} key={creator.id} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="ly-piece ly-piece--note cc-note" aria-hidden="true">
                <div className="cc-note__head">
                  <span>Shortlist</span>
                  <span className="cc-chip cc-chip--ok">3 invited</span>
                </div>
                <p className="cc-note__title">{briefTitle}</p>
                <div className="cc-note__line">
                  <span>Budget</span>
                  <b>{money(briefBudget)}</b>
                </div>
                <div className="cc-note__line">
                  <span>Brand</span>
                  <b>{briefBrand}</b>
                </div>
                <div className="cc-note__line">
                  <span>In pipeline</span>
                  <b>{openBriefs} open briefs</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="product" aria-labelledby="product-h">
        <div className="wrap">
          <div className="cc-head grid">
            <h2 id="product-h" className="span-5">
              Every creator, brief and status in one window.
            </h2>
            <div className="span-6 start-7 cc-head-aside">
              <p>
                The list holds every profile, the open item holds its match for your brief. Scores
                weigh niche, city, budget fit and availability, so you invite the creators who can
                say yes.
              </p>
              <Link className="link" to="/creators">
                Browse all creators
              </Link>
            </div>
          </div>

          <div
            className="cc-app ui" data-visual
            role="img"
            aria-label="The Connect&Create app: a list of creators beside an open brief with ranked matches"
          >
            <div className="cc-app__pane cc-app__pane--list">
              <div className="cc-app__bar">
                <span>Creators</span>
                <span className="cc-chip">{creatorCount}</span>
              </div>
              <div className="cc-app__rows">
                {appCreators.map((creator) => (
                  <div className="cc-app__row" key={creator.id}>
                    <span
                      className="cc-ava cc-ava--sm"
                      style={{
                        background: tint(creator.hue, 55, 90),
                        color: tintStrong(creator.hue, 45, 28),
                      }}
                      aria-hidden="true"
                    >
                      {initials(creator.name)}
                    </span>
                    <div>
                      <b>{creator.name}</b>
                      <small>
                        {creator.niche} · {creator.location}
                      </small>
                    </div>
                    <span className="cc-app__rate">{money(creator.rate_min)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cc-app__pane cc-app__pane--open">
              <div className="cc-brief">
                <div className="cc-brief__head">
                  <div>
                    <p className="cc-brief__brand">{briefBrand}</p>
                    <h3>{briefTitle}</h3>
                  </div>
                  <div className="cc-brief__budget">
                    <span>Budget</span>
                    <b>{money(briefBudget)}</b>
                  </div>
                </div>
                <div className="cc-brief__meta">
                  <span>6 weeks</span>
                  <span>Usage rights 90 days</span>
                  <span>{brief.data?.niche || "Beauty & Skincare"}</span>
                </div>
                <div className="cc-brief__matches">
                  <p className="t-label">Matched creators</p>
                  {matches.map((match) => (
                    <div className="cc-match" key={match.creator.id}>
                      <span
                        className="cc-ava cc-ava--sm"
                        style={{
                          background: tint(match.creator.hue, 55, 90),
                          color: tintStrong(match.creator.hue, 45, 28),
                        }}
                        aria-hidden="true"
                      >
                        {initials(match.creator.name)}
                      </span>
                      <div className="cc-match__body">
                        <div className="cc-match__top">
                          <b>{match.creator.name}</b>
                          <span>{match.creator.location}</span>
                        </div>
                        <div className="cc-bar">
                          <span style={{ width: `${match.score}%` }} />
                        </div>
                        <small>{match.reasons.slice(0, 2).join(" · ")}</small>
                      </div>
                      <span className="cc-chip">{match.score}%</span>
                    </div>
                  ))}
                  {matches.length === 0 && (
                    <p className="t-small muted">Loading matches…</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="features" aria-labelledby="features-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="features-h">Four things a brand can do on the first visit.</h2>
          </div>
          <div className="grid cc-features">
            <article className="cc-feature span-3">
              <h3>Creator filters for niche, city and rate</h3>
              <p>Niche, city, platform, availability and a USD rate ceiling, all on one bar.</p>
              <div className="panel cc-frag">
                <div className="cc-chips">
                  <span className="cc-chip cc-chip--on">Harare</span>
                  <span className="cc-chip">Bulawayo</span>
                  <span className="cc-chip">Victoria Falls</span>
                  <span className="cc-chip">Remote</span>
                </div>
                <div className="cc-slider">
                  <span>Rate ceiling</span>
                  <b>$600</b>
                </div>
                <div className="cc-track">
                  <span style={{ width: "62%" }} />
                </div>
              </div>
              <Link className="link cc-card-link" to="/creators">
                Filter creators
              </Link>
            </article>

            <article className="cc-feature span-3">
              <h3>Creator briefs with a USD budget</h3>
              <p>Budget, timeline and deliverables, visible to creators the moment you post.</p>
              <div className="panel cc-frag">
                <div className="cc-frag__head">
                  <span className="cc-brief__brand">{briefBrand}</span>
                  <span className="cc-chip">Open</span>
                </div>
                <p className="cc-frag__title">{briefTitle}</p>
                <div className="cc-frag__row">
                  <span>Budget</span>
                  <b>{money(briefBudget)}</b>
                </div>
                <div className="cc-frag__row">
                  <span>Timeline</span>
                  <b>6 weeks</b>
                </div>
              </div>
              <Link className="link cc-card-link" to="/briefs/new">
                Publish a brief
              </Link>
            </article>

            <article className="cc-feature span-3">
              <h3>Creator match scores</h3>
              <p>A score from niche, city, budget fit and availability, before you send anything.</p>
              <div className="panel cc-frag">
                {matches.slice(0, 2).map((match) => (
                  <div className="cc-match cc-match--sm" key={`frag-${match.creator.id}`}>
                    <div className="cc-match__body">
                      <div className="cc-match__top">
                        <b>{match.creator.name}</b>
                        <span>{match.score}%</span>
                      </div>
                      <div className="cc-bar">
                        <span style={{ width: `${match.score}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
                {matches.length === 0 && <p className="t-small muted">Match scores load with the brief.</p>}
              </div>
              <Link className="link cc-card-link" to="/briefs/brf_nhaka">
                Read the brief
              </Link>
            </article>

            <article className="cc-feature span-3">
              <h3>Creator collaboration stages</h3>
              <p>Five stages on one board, each change written to the database.</p>
              <div className="panel cc-frag">
                <div className="cc-stages">
                  <span>Invited</span>
                  <span>Negotiating</span>
                  <span>In progress</span>
                  <span>Delivered</span>
                  <span>Paid</span>
                </div>
                <div className="cc-frag__row">
                  <span>In pipeline</span>
                  <b>{stats.data?.collabs ?? 6}</b>
                </div>
              </div>
              <Link className="link cc-card-link" to="/collabs">
                Open the pipeline
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="statement" data-moment="liquid-type" aria-labelledby="statement-h">
        <div className="wrap">
          <h2 id="statement-h" className="mo-lt__type">
            Matched creators.
          </h2>
          <p className="cc-statement__sub">
            Matching runs on the server from niche, city, budget fit and availability, before
            anyone sends an email.
          </p>
          <div className="cc-factors">
            {[
              ["Niche match", 40],
              ["Same city", 20],
              ["Rate fits the budget", 25],
              ["Open availability", 15],
            ].map(([label, points]) => (
              <div className="cc-factor" key={label}>
                <span>{label}</span>
                <b>+{points}</b>
              </div>
            ))}
          </div>
          <div className="cc-statement__matches">
            {matches.slice(0, 3).map((match) => (
              <div className="cc-statement__match" key={`score-${match.creator.id}`}>
                <b>{match.creator.name}</b>
                <span>{match.creator.niche} · {match.creator.location}</span>
                <div className="cc-bar"><span style={{ width: `${match.score}%` }} /></div>
                <em>{match.score}%</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="community" aria-labelledby="community-h">
        <div className="wrap">
          <div className="section-head--split">
            <div>
              <h2 id="community-h">Where creators compare rates and contracts.</h2>
              <p className="t-lead">
                Pricing, usage rights and late payments, answered by people doing the work.
              </p>
            </div>
            <Link className="link" to="/community">
              Open community
            </Link>
          </div>
          <div className="grid cc-community">
            <div className="cc-threads">
              {(threads.data || []).slice(0, 3).map((thread) => (
                <Link className="cc-thread" to={`/community/${thread.id}`} key={thread.id}>
                  <div>
                    <span className="cc-chip">{thread.category}</span>
                    <p className="cc-thread__title">{thread.title}</p>
                    <p>{thread.body}</p>
                  </div>
                  <div className="cc-thread__count">
                    <b>{thread.reply_count}</b>
                    <span>replies</span>
                  </div>
                </Link>
              ))}
              {!threads.data && <p className="t-small muted">Loading threads…</p>}
            </div>
            <aside
              className="cc-reply card"
              role="img"
              aria-label="A community reply about usage rights: plus 25 percent for 90 days, plus 40 percent for a year"
            >
              <div className="cc-reply__head">
                <span className="cc-chip">Rates &amp; contracts</span>
                <span className="cc-chip">7 replies</span>
              </div>
              <p className="cc-reply__body">
                “I quote usage as +25% for 90 days, +40% for a year. Never free.”
              </p>
              <div className="cc-reply__rows">
                <div>
                  <span>Usage, 90 days</span>
                  <b>+25%</b>
                </div>
                <div>
                  <span>Renewal, one year</span>
                  <b>+40%</b>
                </div>
              </div>
              <div className="cc-reply__author">
                <span
                  className="cc-ava cc-ava--sm"
                  style={{ background: tint(18, 55, 90), color: tintStrong(18, 45, 28) }}
                  aria-hidden="true"
                >
                  TM
                </span>
                <div>
                  <b>Thandiwe Moyo</b>
                  <small>Fashion &amp; Style · Harare</small>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
