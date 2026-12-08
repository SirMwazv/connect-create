import { useEffect, useMemo, useState } from "react";
import { Link } from "../lib/router.jsx";
import { api, useApi } from "../lib/api.js";
import { money, timeAgo } from "../lib/format.js";
import { Avatar, Badge, COLLAB_STATUSES, ErrorState, Icon, Skeleton } from "../components/ui.jsx";

export default function Collabs() {
  const { data, loading, error, reload } = useApi("/api/collabs");
  const [items, setItems] = useState([]);
  const [pending, setPending] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (data) setItems(data);
  }, [data]);

  const groups = useMemo(() => {
    const map = {};
    COLLAB_STATUSES.forEach((status) => {
      map[status] = [];
    });
    items.forEach((item) => {
      (map[item.status] || map.Invited).push(item);
    });
    return map;
  }, [items]);

  const totalValue = items.reduce((sum, item) => sum + item.budget, 0);
  const paid = items.filter((item) => item.status === "Paid");
  const inFlight = items.filter((item) => !["Delivered", "Paid"].includes(item.status));

  const move = async (collab, status) => {
    if (status === collab.status) return;
    setPending(collab.id);
    setNotice(null);
    const previous = items;
    setItems((prev) => prev.map((item) => (item.id === collab.id ? { ...item, status } : item)));
    try {
      await api(`/api/collabs/${collab.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setNotice(`${collab.creator_name} moved to ${status}.`);
      reload();
    } catch (err) {
      setItems(previous);
      setNotice(err.message);
    } finally {
      setPending(null);
    }
  };

  return (
    <section className="page-section shell">
      <div className="page-head">
        <p className="kicker">Collaborations</p>
        <h1 className="page-title">Every partnership, one pipeline.</h1>
        <p className="page-sub">
          Move a collaboration forward from the card. Changes are written to the database
          immediately — reload and it&apos;s still there.
        </p>
      </div>

      <div className="board-stats">
        <div>
          <span className="mini-stat-value">{items.length}</span>
          <span className="mini-stat-label">collaborations</span>
        </div>
        <div>
          <span className="mini-stat-value">{inFlight.length}</span>
          <span className="mini-stat-label">in flight</span>
        </div>
        <div>
          <span className="mini-stat-value">{paid.length}</span>
          <span className="mini-stat-label">paid out</span>
        </div>
        <div>
          <span className="mini-stat-value">{money(totalValue)}</span>
          <span className="mini-stat-label">pipeline value</span>
        </div>
        <Link to="/briefs" className="btn btn-ghost btn-sm">
          Add from a brief <Icon name="arrow" size={14} />
        </Link>
      </div>

      {notice && <p className="success">{notice}</p>}
      {loading && <Skeleton lines={5} />}
      {error && <ErrorState message={error} />}

      <div className="board">
        {COLLAB_STATUSES.map((status) => (
          <div className="column" key={status}>
            <div className="column-head">
              <h2>{status}</h2>
              <span>{groups[status].length}</span>
            </div>
            <div className="column-body">
              {groups[status].length === 0 && (
                <p className="column-empty">Nothing here yet.</p>
              )}
              {groups[status].map((collab) => (
                <article
                  className={`collab-card ${pending === collab.id ? "is-busy" : ""}`}
                  key={collab.id}
                >
                  <div className="collab-top">
                    <Avatar name={collab.creator_name} hue={collab.hue} size={34} />
                    <div>
                      <Link to={`/creators/${collab.creator_id}`} className="collab-name">
                        {collab.creator_name}
                      </Link>
                      <p className="collab-niche">{collab.niche}</p>
                    </div>
                  </div>
                  <Link to={`/briefs/${collab.brief_id}`} className="collab-brief">
                    {collab.brief_title}
                  </Link>
                  <div className="collab-meta">
                    <span>{collab.brand_name}</span>
                    <strong>{money(collab.budget)}</strong>
                  </div>
                  <div className="collab-foot">
                    <select
                      value={collab.status}
                      onChange={(event) => move(collab, event.target.value)}
                      aria-label={`Status for ${collab.creator_name}`}
                    >
                      {COLLAB_STATUSES.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                    <span className="collab-time">{timeAgo(collab.updated_at)}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pane pipeline-note">
        <Badge tone="accent">Demo tip</Badge>
        <p>
          Invite more creators from any <Link to="/briefs">brief</Link> page, then move them
          through the stages here. Nothing is mocked — this board reads and writes Cloudflare D1.
        </p>
      </div>
    </section>
  );
}
