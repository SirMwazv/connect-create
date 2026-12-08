import { useState } from "react";
import { Link, useRouter } from "../lib/router.jsx";
import { api, useApi } from "../lib/api.js";
import { timeAgo } from "../lib/format.js";
import { Avatar, Badge, ErrorState, Icon, Skeleton } from "../components/ui.jsx";

function hueFor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) % 360;
  return hash;
}

export default function ThreadDetail({ id }) {
  const { data: thread, loading, error, reload } = useApi(`/api/threads/${id}`);
  const [reply, setReply] = useState("");
  const [author, setAuthor] = useState("Demo creator");
  const [busy, setBusy] = useState(false);
  const [replyError, setReplyError] = useState(null);
  const { navigate } = useRouter();

  const submit = async (event) => {
    event.preventDefault();
    if (!reply.trim()) return;
    setBusy(true);
    setReplyError(null);
    try {
      await api(`/api/threads/${id}/posts`, {
        method: "POST",
        body: JSON.stringify({ body: reply, author }),
      });
      setReply("");
      setBusy(false);
      reload();
    } catch (err) {
      setReplyError(err.message);
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <section className="page-section shell">
        <Skeleton lines={6} />
      </section>
    );
  }
  if (error || !thread) {
    return (
      <section className="page-section shell">
        <ErrorState message={error || "Thread not found"} />
        <Link to="/community" className="btn btn-ink">
          Back to community
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section shell">
      <button type="button" className="back-link" onClick={() => navigate("/community")}>
        ← Community
      </button>

      <article className="thread-detail">
        <Badge tone="accent">{thread.category}</Badge>
        <h1 className="page-title">{thread.title}</h1>
        <div className="thread-detail-meta">
          <Avatar name={thread.author} hue={hueFor(thread.author)} size={34} />
          <div>
            <strong>{thread.author}</strong>
            <p className="muted">
              {timeAgo(thread.created_at)} · {thread.posts.length} repl
              {thread.posts.length === 1 ? "y" : "ies"}
            </p>
          </div>
        </div>
        <p className="thread-detail-body">{thread.body}</p>
      </article>

      <div className="reply-list">
        {thread.posts.map((post) => (
          <div className="reply" key={post.id}>
            <Avatar name={post.author} hue={hueFor(post.author)} size={38} />
            <div className="reply-body">
              <div className="reply-head">
                <strong>{post.author}</strong>
                <span className="muted">{timeAgo(post.created_at)}</span>
              </div>
              <p>{post.body}</p>
            </div>
          </div>
        ))}
      </div>

      <form className="pane reply-form" onSubmit={submit}>
        <p className="pane-kicker">Add your take</p>
        <div className="form-grid">
          <label className="form-row">
            <span className="form-label">Your name</span>
            <input value={author} onChange={(event) => setAuthor(event.target.value)} maxLength={60} />
          </label>
        </div>
        <label className="form-row">
          <span className="form-label">Reply</span>
          <textarea
            value={reply}
            onChange={(event) => setReply(event.target.value)}
            rows={4}
            placeholder="Share what worked for you…"
            required
          />
        </label>
        {replyError && <p className="form-error">{replyError}</p>}
        <button type="submit" className="btn btn-ink" disabled={busy || !reply.trim()}>
          {busy ? "Posting…" : "Post reply"} <Icon name="arrow" size={15} />
        </button>
      </form>
    </section>
  );
}
