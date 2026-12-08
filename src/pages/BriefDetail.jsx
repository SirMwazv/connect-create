import { useState } from "react";
import { Link, useRouter } from "../lib/router.jsx";
import { api, useApi } from "../lib/api.js";
import { money } from "../lib/format.js";
import {
  Avatar,
  Badge,
  ErrorState,
  Icon,
  ScoreBar,
  Skeleton,
  Verified,
} from "../components/ui.jsx";

export default function BriefDetail({ id }) {
  const { data: brief, loading, error, reload } = useApi(`/api/briefs/${id}`);
  const [inviting, setInviting] = useState(null);
  const [notice, setNotice] = useState(null);
  const { navigate } = useRouter();

  if (loading) {
    return (
      <section className="page-section shell">
        <Skeleton lines={6} />
      </section>
    );
  }
  if (error || !brief) {
    return (
      <section className="page-section shell">
        <ErrorState message={error || "Brief not found"} />
        <Link to="/briefs" className="btn btn-ink">
          Back to briefs
        </Link>
      </section>
    );
  }

  const invite = async (creatorId, creatorName) => {
    setInviting(creatorId);
    setNotice(null);
    try {
      const response = await api("/api/collabs", {
        method: "POST",
        body: JSON.stringify({ creator_id: creatorId, brief_id: brief.id }),
      });
      setNotice(
        response.duplicate
          ? `${creatorName} is already in the pipeline for this brief.`
          : `${creatorName} added to the pipeline as Invited.`
      );
      reload();
    } catch (err) {
      setNotice(err.message);
    } finally {
      setInviting(null);
    }
  };

  return (
    <section className="page-section shell">
      <button type="button" className="back-link" onClick={() => navigate("/briefs")}>
        ← All briefs
      </button>

      <div className="brief-layout">
        <div className="brief-main">
          <div className="brief-head">
            <div className="brief-brand-row">
              <Link to={`/brands/${brief.brand_id}`} className="brief-brand-link">
                {brief.brand_name}
              </Link>
              <Badge tone={brief.status === "open" ? "green" : "neutral"} dot>
                {brief.status === "open" ? "Open" : "Filled"}
              </Badge>
            </div>
            <h1 className="page-title">{brief.title}</h1>
            <div className="brief-facts">
              <span>
                <Icon name="briefcase" size={15} /> {brief.niche}
              </span>
              <span>
                <Icon name="clock" size={15} /> {brief.timeline}
              </span>
              <span>
                <Icon name="pin" size={15} /> {brief.brand_location}
              </span>
            </div>
          </div>

          <div className="pane">
            <p className="pane-kicker">The brief</p>
            <p className="brief-body">{brief.description}</p>
            <p className="pane-kicker spaced">Deliverables</p>
            <p>{brief.deliverables}</p>
          </div>

          <div className="pane">
            <div className="pane-head-row">
              <div>
                <p className="pane-kicker">Matched creators</p>
                <h2 className="pane-title">Best fit for this budget and niche</h2>
              </div>
              <span className="muted">{brief.matches.length} shown</span>
            </div>

            {notice && <p className="success">{notice}</p>}

            <ul className="match-list">
              {brief.matches.map((match) => (
                <li key={match.creator.id} className="match-row">
                  <Avatar name={match.creator.name} hue={match.creator.hue} size={44} />
                  <div className="match-body">
                    <div className="match-top">
                      <Link to={`/creators/${match.creator.id}`} className="match-name">
                        {match.creator.name} <Verified show={match.creator.verified} />
                      </Link>
                      <span className="match-rate">
                        {money(match.creator.rate_min)}–{money(match.creator.rate_max)}
                      </span>
                    </div>
                    <p className="muted">
                      {match.creator.niche} · {match.creator.location} ·{" "}
                      {match.creator.availability}
                    </p>
                    <ScoreBar score={match.score} />
                    <p className="match-reasons">{match.reasons.join(" · ")}</p>
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${match.invited ? "btn-disabled" : "btn-ink"}`}
                    disabled={match.invited || inviting === match.creator.id}
                    onClick={() => invite(match.creator.id, match.creator.name)}
                  >
                    {match.invited ? (
                      <>
                        <Icon name="check" size={14} /> Invited
                      </>
                    ) : inviting === match.creator.id ? (
                      "Inviting…"
                    ) : (
                      "Invite"
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="brief-side">
          <div className="pane pane-tinted">
            <p className="pane-kicker">Budget</p>
            <p className="rate-big">{money(brief.budget)}</p>
            <p className="muted">Fixed campaign fee. Usage rights negotiable.</p>
            <ul className="facts">
              <li>
                <Icon name="clock" size={15} /> {brief.timeline}
              </li>
              <li>
                <Icon name="users" size={15} /> {brief.collab_count} in pipeline
              </li>
            </ul>
            <Link to="/collabs" className="btn btn-ink btn-block">
              Open pipeline
            </Link>
          </div>

          <div className="pane">
            <p className="pane-kicker">About the brand</p>
            <h3 className="pane-title">{brief.brand_name}</h3>
            <p className="muted">{brief.brand_values}</p>
            <p className="muted">
              <strong>Audience:</strong> {brief.brand_audience}
            </p>
            <Link to={`/brands/${brief.brand_id}`} className="text-link">
              Brand profile <Icon name="arrow" size={14} />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
