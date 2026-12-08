import { useState } from "react";
import { Link, useRouter } from "../lib/router.jsx";
import { api, useApi } from "../lib/api.js";
import { compact, money, tint } from "../lib/format.js";
import {
  Avatar,
  Badge,
  ErrorState,
  Icon,
  ScoreBar,
  Skeleton,
  StatusBadge,
  Verified,
} from "../components/ui.jsx";

export default function CreatorDetail({ id }) {
  const { data: creator, loading, error } = useApi(`/api/creators/${id}`);
  const briefs = useApi("/api/briefs");
  const [briefId, setBriefId] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [inviteError, setInviteError] = useState(null);
  const { navigate } = useRouter();

  if (loading) {
    return (
      <section className="page-section shell">
        <Skeleton lines={6} />
      </section>
    );
  }
  if (error || !creator) {
    return (
      <section className="page-section shell">
        <ErrorState message={error || "Creator not found"} />
        <Link to="/creators" className="btn btn-ink">
          Back to creators
        </Link>
      </section>
    );
  }

  const openBriefs = (briefs.data || []).filter((brief) => brief.status === "open");
  const chosenBrief = openBriefs.find((brief) => brief.id === briefId);

  const invite = async (event) => {
    event.preventDefault();
    if (!briefId) return;
    setBusy(true);
    setInviteError(null);
    setResult(null);
    try {
      const response = await api("/api/collabs", {
        method: "POST",
        body: JSON.stringify({ creator_id: creator.id, brief_id: briefId }),
      });
      setResult({ ...response, title: chosenBrief?.title });
    } catch (err) {
      setInviteError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="page-section shell">
      <button type="button" className="back-link" onClick={() => navigate("/creators")}>
        ← All creators
      </button>

      <div className="profile-head">
        <Avatar name={creator.name} hue={creator.hue} size={96} square />
        <div className="profile-id">
          <h1 className="profile-name">
            {creator.name} <Verified show={creator.verified} />
          </h1>
          <p className="profile-handle">
            {creator.handle} · {creator.platform}
          </p>
          <div className="profile-badges">
            <Badge tone="accent">{creator.niche}</Badge>
            <Badge tone="neutral">{creator.location}</Badge>
            <Badge tone={creator.availability.toLowerCase().startsWith("open") ? "green" : "gold"} dot>
              {creator.availability}
            </Badge>
          </div>
        </div>
        <div className="profile-stats">
          <div>
            <strong>{compact(creator.followers)}</strong>
            <span>followers</span>
          </div>
          <div>
            <strong>{creator.work.length}</strong>
            <span>case studies</span>
          </div>
          <div>
            <strong>{creator.collabs.length}</strong>
            <span>collaborations</span>
          </div>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-main">
          <div className="pane">
            <h2 className="pane-title">About</h2>
            <p className="profile-bio">{creator.bio}</p>
          </div>

          <div className="pane">
            <h2 className="pane-title">Portfolio</h2>
            <div className="work-grid">
              {creator.work.map((work) => (
                <article
                  key={work.id}
                  className="work-tile"
                  style={{
                    background: `linear-gradient(150deg, ${tint(work.hue, 62, 88)}, ${tint(work.hue, 52, 70)})`,
                  }}
                >
                  <span className="work-format">{work.format}</span>
                  <span className="work-title">{work.title}</span>
                  <span className="work-result">{work.result}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="pane">
            <h2 className="pane-title">Collaboration activity</h2>
            {creator.collabs.length === 0 ? (
              <p className="muted">No collaborations yet — invite this creator to a brief.</p>
            ) : (
              <ul className="activity">
                {creator.collabs.map((collab) => (
                  <li key={collab.id}>
                    <div>
                      <Link to={`/briefs/${collab.brief_id}`} className="activity-title">
                        {collab.title}
                      </Link>
                      <p className="muted">
                        {collab.brand_name} · {money(collab.budget)}
                      </p>
                    </div>
                    <StatusBadge status={collab.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <aside className="profile-side">
          <div className="pane pane-tinted">
            <p className="pane-kicker">Rate card</p>
            <p className="rate-big">
              {money(creator.rate_min)} <span>–</span> {money(creator.rate_max)}
            </p>
            <p className="muted">Per deliverable. Usage rights quoted separately.</p>
            <ul className="facts">
              <li>
                <Icon name="users" size={15} /> {compact(creator.followers)} followers
              </li>
              <li>
                <Icon name="pin" size={15} /> {creator.location}
              </li>
              <li>
                <Icon name="bolt" size={15} /> {creator.availability}
              </li>
            </ul>
          </div>

          <div className="pane">
            <p className="pane-kicker">Invite to a brief</p>
            <form onSubmit={invite} className="invite-form">
              <select
                value={briefId}
                onChange={(event) => {
                  setBriefId(event.target.value);
                  setResult(null);
                }}
                aria-label="Choose an open brief"
              >
                <option value="">Choose an open brief…</option>
                {openBriefs.map((brief) => (
                  <option key={brief.id} value={brief.id}>
                    {brief.title} · {money(brief.budget)}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn btn-ink btn-block" disabled={!briefId || busy}>
                {busy ? "Adding…" : "Add to pipeline"}
              </button>
            </form>
            {briefId && chosenBrief && (
              <div className="match-note">
                <div className="match-note-head">
                  <span>Fit for this brief</span>
                  <ScoreBar score={82} />
                </div>
                <p className="muted">
                  Niche and rate checked against {chosenBrief.brand_name}&apos;s budget of{" "}
                  {money(chosenBrief.budget)}.
                </p>
              </div>
            )}
            {result && (
              <p className="success">
                {result.duplicate
                  ? "Already in the pipeline for that brief."
                  : "Added as Invited."}{" "}
                <Link to="/collabs" className="text-link">
                  View pipeline <Icon name="arrow" size={13} />
                </Link>
              </p>
            )}
            {inviteError && <p className="form-msg">{inviteError}</p>}
          </div>
        </aside>
      </div>
    </section>
  );
}
