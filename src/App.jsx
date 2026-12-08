import { Link, RouterProvider, useRouter } from "./lib/router.jsx";
import Home from "./pages/Home.jsx";
import Creators from "./pages/Creators.jsx";
import CreatorDetail from "./pages/CreatorDetail.jsx";
import Brands from "./pages/Brands.jsx";
import BrandDetail from "./pages/BrandDetail.jsx";
import Briefs from "./pages/Briefs.jsx";
import BriefDetail from "./pages/BriefDetail.jsx";
import NewBrief from "./pages/NewBrief.jsx";
import Collabs from "./pages/Collabs.jsx";
import Community from "./pages/Community.jsx";
import ThreadDetail from "./pages/ThreadDetail.jsx";

const NAV = [
  { to: "/creators", label: "Creators" },
  { to: "/brands", label: "Brands" },
  { to: "/briefs", label: "Briefs" },
  { to: "/collabs", label: "Pipeline" },
  { to: "/community", label: "Community" },
];

function Mark() {
  return <span className="mark" data-mark="dots" aria-hidden="true" />;
}

function Header() {
  const { path } = useRouter();
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <Link className="nav__logo" to="/">
          <Mark />
          Connect&amp;Create
        </Link>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <Link className="nav__link" to="/creators" aria-current={path.startsWith("/creators") ? "page" : undefined}>
              Creators
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Discover</p>
                  <Link to="/creators">
                    All creators<span>Niche, city, platform, rate</span>
                  </Link>
                  <Link to="/creators">
                    Beauty and skincare<span>Filtered to the niche</span>
                  </Link>
                  <Link to="/creators">
                    Available now<span>Open slots this month</span>
                  </Link>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Work</p>
                  <Link to="/briefs">
                    Open briefs<span>Budgets published in USD</span>
                  </Link>
                  <Link to="/collabs">
                    Collaboration pipeline<span>Invite to paid</span>
                  </Link>
                </div>
                <Link className="menu-card span-3 start-10" to="/creators">
                  <div className="panel">
                    <div className="cc-menu-frag" aria-hidden="true">
                      <span className="cc-menu-frag__name">Thandiwe Moyo</span>
                      <span className="cc-menu-frag__meta">Fashion &amp; Style · Harare</span>
                      <span className="cc-menu-frag__rate">$120–$420</span>
                    </div>
                  </div>
                  <span className="t-card">15 creators</span>
                  <span className="t-small muted">Six cities, twelve niches</span>
                </Link>
              </div>
            </div>
          </div>
          {NAV.slice(1).map((item) => (
            <div className="nav__item" key={item.to}>
              <Link
                className="nav__link"
                to={item.to}
                aria-current={path.startsWith(item.to) ? "page" : undefined}
              >
                {item.label}
              </Link>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <Link className="btn btn--primary" to="/briefs/new">
            Post a brief
          </Link>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

function ClosingFooter() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">Post a brief, get matched.</h2>
              <p className="t-lead">Free to post. Creators see it in the open feed immediately.</p>
            </div>
            <Link className="btn btn--primary" to="/briefs/new">
              Post a brief
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </Link>
          </div>
          <p className="close__word" aria-hidden="true">
            Connect&amp;Create
          </p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Link className="nav__logo" to="/">
                <Mark />
                Connect&amp;Create
              </Link>
              <p className="footer__lede">
                A creator marketplace for Zimbabwean brands, priced in USD.
              </p>
            </div>
            <div className="span-2 footer__col">
              <h3>Creators</h3>
              <ul>
                <li>
                  <Link to="/creators">Browse creators</Link>
                </li>
                <li>
                  <Link to="/brands">Brands hiring</Link>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Work</h3>
              <ul>
                <li>
                  <Link to="/briefs">Open briefs</Link>
                </li>
                <li>
                  <Link to="/collabs">Pipeline</Link>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Community</h3>
              <ul>
                <li>
                  <Link to="/community">Threads</Link>
                </li>
                <li>
                  <Link to="/briefs/new">Post a brief</Link>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Demo</h3>
              <ul>
                <li>
                  <Link to="/collabs">See the pipeline</Link>
                </li>
                <li>
                  <Link to="/community">Ask a question</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>© 2026 Connect&amp;Create</span>
            <span>Harare, Zimbabwe</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CompactFooter() {
  return (
    <footer className="cc-footer">
      <div className="wrap cc-footer__inner">
        <Link className="nav__logo" to="/">
          <Mark />
          Connect&amp;Create
        </Link>
        <p className="t-small muted">A creator marketplace for Zimbabwean brands, priced in USD.</p>
        <div className="cc-footer__links">
          <Link to="/creators">Creators</Link>
          <Link to="/briefs">Briefs</Link>
          <Link to="/collabs">Pipeline</Link>
          <Link to="/community">Community</Link>
        </div>
      </div>
    </footer>
  );
}

function Routes() {
  const { path } = useRouter();
  const parts = path.split("/").filter(Boolean);
  const [section, id] = parts;

  let page;
  let appView = false;
  if (!section) page = <Home />;
  else if (section === "creators" && !id) page = <Creators />;
  else if (section === "creators") page = <CreatorDetail id={id} />;
  else if (section === "brands" && !id) page = <Brands />;
  else if (section === "brands") page = <BrandDetail id={id} />;
  else if (section === "briefs" && id === "new") page = <NewBrief />;
  else if (section === "briefs" && !id) page = <Briefs />;
  else if (section === "briefs") page = <BriefDetail id={id} />;
  else if (section === "collabs") page = <Collabs />;
  else if (section === "community" && !id) page = <Community />;
  else if (section === "community") page = <ThreadDetail id={id} />;
  else {
    appView = true;
    page = (
      <section className="page-section">
        <div className="wrap">
          <p className="t-label muted">404</p>
          <h1 className="page-title">This page doesn't exist yet.</h1>
          <Link to="/" className="btn btn--primary">
            Go to discovery
          </Link>
        </div>
      </section>
    );
  }

  if (section && !appView) appView = true;

  return (
    <>
      <main id="top" className={appView ? "app-main" : undefined}>
        {appView ? <div className="app-view">{page}</div> : page}
      </main>
      {path === "/" ? <ClosingFooter /> : <CompactFooter />}
    </>
  );
}

function AppShell() {
  return (
    <>
      <Header />
      <Routes />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
