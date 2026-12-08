import { useEffect } from "react";
import { Link, RouterProvider, useRouter } from "./lib/router.jsx";
import { usePersona } from "./lib/api.js";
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
  { to: "/collabs", label: "Collaborations" },
  { to: "/community", label: "Community" },
];

function Header({ persona, setPersona }) {
  const { path } = useRouter();
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link to="/" className="wordmark">
          Connect<span className="amp">&amp;</span>Create
        </Link>
        <nav className="nav">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${path.startsWith(item.to) ? "is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-side">
          <div className="persona" role="group" aria-label="Demo perspective">
            <button
              type="button"
              className={persona === "brand" ? "is-on" : ""}
              onClick={() => setPersona("brand")}
            >
              Brand
            </button>
            <button
              type="button"
              className={persona === "creator" ? "is-on" : ""}
              onClick={() => setPersona("creator")}
            >
              Creator
            </button>
          </div>
          <Link to="/briefs/new" className="btn btn-accent btn-sm">
            Post a brief
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <p className="wordmark wordmark-footer">
            Connect<span className="amp">&amp;</span>Create
          </p>
          <p className="footer-copy">
            Bridging the divide between Zimbabwean businesses and creators. Built in Harare — a
            working MVP demo where every collaboration, brief and thread is stored in Cloudflare D1.
          </p>
        </div>
        <div className="footer-links">
          <Link to="/creators">Find creators</Link>
          <Link to="/briefs">Open briefs</Link>
          <Link to="/community">Community</Link>
          <Link to="/briefs/new">Post a brief</Link>
        </div>
      </div>
    </footer>
  );
}

function Routes({ persona, setPersona }) {
  const { path } = useRouter();
  const parts = path.split("/").filter(Boolean);
  const [section, id] = parts;

  useEffect(() => {
    document.title = "Connect&Create — where Zimbabwean brands meet creators";
  }, []);

  let page;
  if (!section) page = <Home persona={persona} setPersona={setPersona} />;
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
  else
    page = (
      <section className="section shell">
        <p className="kicker">404</p>
        <h1 className="page-title">This page doesn&apos;t exist yet.</h1>
        <Link to="/" className="btn btn-ink">
          Back to discovery
        </Link>
      </section>
    );

  return <main>{page}</main>;
}

function AppShell() {
  const [persona, setPersona] = usePersona();
  return (
    <>
      <Header persona={persona} setPersona={setPersona} />
      <Routes persona={persona} setPersona={setPersona} />
      <Footer />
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
