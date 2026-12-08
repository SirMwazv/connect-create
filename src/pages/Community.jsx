import { useMemo, useState } from "react";
import { Link, useRouter } from "../lib/router.jsx";
import { api, useApi } from "../lib/api.js";
import { timeAgo } from "../lib/format.js";
import { Badge, ErrorState, Field, Icon, Skeleton } from "../components/ui.jsx";

const CATEGORIES = ["All", "Rates & contracts", "Winning work", "Brief feedback", "General"];

export default function Community() {
  const { data, loading, error, reload } = useApi("/api/threads");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    body: "",
    category: "Rates & contracts",
    author: "Demo creator",
  });
  const [formError, setFormError] = useState(null);
  const [busy, setBusy] = useState(false);
  const { navigate } = useRouter();

  const threads = useMemo(() => {
    const list = data || [];
    return category === "All" ? list : list.filter((thread) => thread.category === category);
  }, [data, category]);

  const submit = async (event) => {
    event.preventDefault();
    setFormError(null);
    setBusy(true);
    try {
      const created = await api("/api/threads", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setBusy(false);
      setShowForm(false);
      setForm((prev) => ({ ...prev, title: "", body: "" }));
      reload();
      navigate(`/community/${created.id}`);
    } catch (err) {
      setFormError(err.message);
      setBusy(false);
    }
  };

  return (
    <section className="page-section shell">
      <div className="page-head page-head-row">
        <div>
          <p className="kicker">Community</p>
          <h1 className="page-title">The part nobody puts in the deck.</h1>
          <p className="page-sub">
            Rates, contracts, pitching and late payments — discussed openly by creators and brands.
          </p>
        </div>
        <button type="button" className="btn btn-ink" onClick={() => setShowForm((value) => !value)}>
          {showForm ? (
            <>
              <Icon name="close" size={15} /> Close
            </>
          ) : (
            <>
              <Icon name="plus" size={16} /> Start a thread
            </>
          )}
        </button>
      </div>

      {showForm && (
        <form className="pane thread-form" onSubmit={submit}>
          <div className="form-grid">
            <Field label="Your name">
              <input
                value={form.author}
                onChange={(event) => setForm({ ...form, author: event.target.value })}
                maxLength={60}
              />
            </Field>
            <Field label="Category">
              <select
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
              >
                {CATEGORIES.filter((item) => item !== "All").map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Title">
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="What do you want to know?"
              maxLength={140}
              required
            />
          </Field>
          <Field label="Details" hint="Context gets better answers.">
            <textarea
              value={form.body}
              onChange={(event) => setForm({ ...form, body: event.target.value })}
              rows={4}
              required
            />
          </Field>
          {formError && <p className="form-error">{formError}</p>}
          <button type="submit" className="btn btn-accent" disabled={busy}>
            {busy ? "Posting…" : "Post thread"}
          </button>
        </form>
      )}

      <div className="seg tabs-standalone">
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "is-on" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {loading && <Skeleton lines={5} />}
      {error && <ErrorState message={error} />}

      <div className="thread-list">
        {threads.map((thread) => (
          <Link to={`/community/${thread.id}`} className="thread-row" key={thread.id}>
            <div className="thread-main">
              <div className="thread-top">
                <Badge tone="accent">{thread.category}</Badge>
                <span className="thread-time">
                  <Icon name="clock" size={13} /> {timeAgo(thread.last_reply || thread.created_at)}
                </span>
              </div>
              <h2 className="thread-title">{thread.title}</h2>
              <p className="thread-excerpt">{thread.body}</p>
              <p className="thread-author">
                Started by <strong>{thread.author}</strong>
              </p>
            </div>
            <div className="thread-replies">
              <strong>{thread.reply_count}</strong>
              <span>repl{thread.reply_count === 1 ? "y" : "ies"}</span>
            </div>
          </Link>
        ))}
      </div>

      {!loading && threads.length === 0 && (
        <div className="empty">
          <p className="empty-title">No threads in this category</p>
          <p className="empty-copy">Be the first to ask.</p>
        </div>
      )}
    </section>
  );
}
