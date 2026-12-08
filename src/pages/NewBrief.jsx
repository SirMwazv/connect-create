import { useState } from "react";
import { api, useApi } from "../lib/api.js";
import { useRouter } from "../lib/router.jsx";
import { Field, Icon, NICHES } from "../components/ui.jsx";

const INITIAL = {
  brand_id: "",
  title: "",
  niche: "Beauty & Skincare",
  budget: 2500,
  timeline: "4 weeks",
  deliverables: "2 short videos + 1 carousel",
  description: "",
};

export default function NewBrief() {
  const brands = useApi("/api/brands");
  const [form, setForm] = useState(INITIAL);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const { navigate } = useRouter();

  const set = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const created = await api("/api/briefs", {
        method: "POST",
        body: JSON.stringify({ ...form, budget: Number(form.budget) }),
      });
      navigate(`/briefs/${created.id}`);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const brandList = brands.data || [];

  return (
    <section className="page-section shell">
      <div className="page-head narrow">
        <p className="kicker">Post a brief</p>
        <h1 className="page-title">Describe the work. Get matched.</h1>
        <p className="page-sub">
          Briefs are public and stay open until you mark them filled. Matching ranks creators by
          niche, city, budget fit and availability.
        </p>
      </div>

      <form onSubmit={submit} className="brief-form">
        <div className="brief-form-main">
          <Field label="Brand">
            <select name="brand_id" value={form.brand_id} onChange={set("brand_id")} required>
              <option value="">Choose the brand posting this…</option>
              {brandList.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name} · {brand.industry}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Campaign title">
            <input
              name="title"
              value={form.title}
              onChange={set("title")}
              placeholder="e.g. Winter barrier-repair campaign"
              maxLength={120}
              required
            />
          </Field>

          <div className="form-grid">
            <Field label="Niche">
              <select name="niche" value={form.niche} onChange={set("niche")}>
                {NICHES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Budget (USD)">
              <input
                name="budget"
                type="number"
                min="100"
                step="100"
                value={form.budget}
                onChange={set("budget")}
                required
              />
            </Field>
            <Field label="Timeline">
              <input
                name="timeline"
                value={form.timeline}
                onChange={set("timeline")}
                placeholder="4 weeks"
              />
            </Field>
          </div>

          <Field label="Deliverables">
            <input
              name="deliverables"
              value={form.deliverables}
              onChange={set("deliverables")}
              placeholder="2 TikToks + 1 Reel"
            />
          </Field>

          <Field
            label="What are we making?"
            hint="Be specific about the product, the story and what success looks like."
          >
            <textarea
              name="description"
              value={form.description}
              onChange={set("description")}
              rows={6}
              placeholder="We're launching…"
              required
            />
          </Field>

          {error && <p className="form-error">{error}</p>}
        </div>

        <aside className="brief-form-side">
          <div className="pane pane-tinted">
            <p className="pane-kicker">What happens next</p>
            <ol className="steps-mini">
              <li>Your brief appears in the open feed immediately.</li>
              <li>Match scores rank creators by niche, city, budget fit and availability.</li>
              <li>Invite creators and track them in the collaboration pipeline.</li>
            </ol>
          </div>
          <button type="submit" className="btn btn-accent btn-block" disabled={busy}>
            {busy ? "Publishing…" : "Publish brief"} <Icon name="arrow" size={16} />
          </button>
          <p className="muted center">No payment required to post.</p>
        </aside>
      </form>
    </section>
  );
}
