import { Link, useRouter } from "../lib/router.jsx";
import { useApi } from "../lib/api.js";
import { initials, tint, tintStrong } from "../lib/format.js";
import { BriefCard, ErrorState, Skeleton } from "../components/ui.jsx";

export default function BrandDetail({ id }) {
  const { data: brand, loading, error } = useApi(`/api/brands/${id}`);
  const { navigate } = useRouter();

  if (loading) {
    return (
      <section className="page-section shell">
        <Skeleton lines={6} />
      </section>
    );
  }
  if (error || !brand) {
    return (
      <section className="page-section shell">
        <ErrorState message={error || "Brand not found"} />
        <Link to="/brands" className="btn btn-ink">
          Back to brands
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section shell">
      <button type="button" className="back-link" onClick={() => navigate("/brands")}>
        ← All brands
      </button>

      <div className="brand-head">
        <span
          className="brand-mark brand-mark-xl"
          style={{ background: tint(brand.hue, 45, 88), color: tintStrong(brand.hue) }}
        >
          {initials(brand.name)}
        </span>
        <div>
          <p className="kicker">{brand.industry}</p>
          <h1 className="page-title brand-page-title">{brand.name}</h1>
          <p className="page-sub">{brand.location}</p>
        </div>
      </div>

      <div className="brand-facts">
        <div className="pane">
          <p className="pane-kicker">Values</p>
          <p>{brand.brand_values}</p>
        </div>
        <div className="pane">
          <p className="pane-kicker">Target audience</p>
          <p>{brand.audience}</p>
        </div>
        <div className="pane">
          <p className="pane-kicker">Collaboration goals</p>
          <p>{brand.goals}</p>
        </div>
      </div>

      <div className="section-head">
        <div>
          <p className="kicker">Briefs</p>
          <h2 className="section-title">{brand.open_briefs} open right now</h2>
        </div>
        <Link to="/briefs/new" className="btn btn-ghost btn-sm">
          Post a brief
        </Link>
      </div>

      <div className="cards-grid grid-briefs">
        {brand.briefs.map((brief) => (
          <BriefCard
            key={brief.id}
            brief={{ ...brief, brand_name: brand.name, brand_hue: brand.hue, brand_location: brand.location }}
          />
        ))}
      </div>
    </section>
  );
}
