import { useApi } from "../lib/api.js";
import { Link } from "../lib/router.jsx";
import { initials, tint, tintStrong } from "../lib/format.js";
import { Badge, ErrorState, Skeleton } from "../components/ui.jsx";

export default function Brands() {
  const { data, loading, error } = useApi("/api/brands");

  return (
    <section className="page-section shell">
      <div className="page-head">
        <p className="kicker">For creators</p>
        <h1 className="page-title">Brands that are actually hiring.</h1>
        <p className="page-sub">
          Every profile shows values, target audience and collaboration goals — so you can pitch
          work that fits before you send anything.
        </p>
      </div>

      {loading && <Skeleton lines={5} />}
      {error && <ErrorState message={error} />}
      <div className="cards-grid grid-brands">
        {(data || []).map((brand) => (
          <Link to={`/brands/${brand.id}`} className="brand-card" key={brand.id}>
            <div className="brand-card-top">
              <span
                className="brand-mark brand-mark-lg"
                style={{ background: tint(brand.hue, 45, 88), color: tintStrong(brand.hue) }}
              >
                {initials(brand.name)}
              </span>
              <Badge tone="neutral">{brand.industry}</Badge>
            </div>
            <h2 className="brand-name">{brand.name}</h2>
            <p className="brand-location">{brand.location}</p>
            <p className="brand-values">{brand.brand_values}</p>
            <div className="brand-foot">
              <span>
                <strong>{brand.open_briefs}</strong> open brief{brand.open_briefs === 1 ? "" : "s"}
              </span>
              <span className="text-link">
                View profile →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
