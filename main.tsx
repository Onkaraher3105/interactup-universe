import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  Sun,
  Moon,
  Menu,
  X,
  Bookmark,
  Users,
  Landmark,
  Globe2,
  Mic,
  Compass,
  LayoutDashboard,
  Sparkles,
  Pause,
  Play,
} from "lucide-react";
import { Universe, roles } from "./Universe";
import { routes, items, official, linkedin, wa, nexus, goals } from "./data";
import { Contact, Estimate, Lab, Finder, Roadmap, local } from "./Tools";
import "@fontsource-variable/manrope";
import "./style.css";
const Network = lazy(() => import("./Network"));
const nav = ["Home", "Opportunities", "Events", "Community", "About"];
const Brand = () => (
  <a className="brand" href="#Home">
    <img src="./mark.svg" alt="" />
    Interact<b>Up</b>
  </a>
);
const photo = (
  <img
    className="photo"
    loading="lazy"
    src="./circle.webp"
    width="960"
    height="640"
    alt="Illustration of a student speaking among peers"
  />
);
function Stats() {
  return (
    <div className="stats">
      {[Users, Landmark, Globe2].map((Icon, i) => (
        <div key={i}>
          <Icon />
          <div>
            <strong>{["6,000+", "45+", "45+"][i]}</strong>
            <span>
              {["Community members", "Campuses reached", "Cities reached"][i]}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
function App() {
  const [page, P] = useState(location.hash.slice(1) || "Home"),
    [menu, M] = useState(false),
    [light, B] = local("light", false),
    [saved, save] = local<number[]>("saved", []),
    [answers, A] = local<string[]>("answers", []),
    [detail, F] = useState(-1),
    [query, Q] = useState(""),
    [category, K] = useState("All"),
    [sort, O] = useState("Featured"),
    [practice] = local("practice", 0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function change() {
      P(location.hash.slice(1) || "Home");
      M(false);
      Q("");
      K("All");
      O("Featured");
      dialog.current?.close();
      window.scrollTo(0, 0);
      document.querySelector("main")?.focus();
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);
  useEffect(() => {
    document.title =
      "InteractUp — " + (page === "Home" ? "The Opportunity Universe" : page);
    const ob = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("seen");
      }),
    );
    document.querySelectorAll("section").forEach((s) => ob.observe(s));
    return () => ob.disconnect();
  }, [page]);
  const role = roles.indexOf(page),
    d = items[detail],
    all = items.map((_, i) => i);
  const score = (i: number) =>
    Number(items[i][4] === answers[4]) * 5 +
    Number(items[i][1] === answers[3]) * 4 +
    Number(routes[roles.indexOf(answers[0])]?.[2].includes(String(i))) * 2 +
    Number(
      [
        "Communication",
        "Business",
        "Careers",
        "Social impact",
        "Business",
        "Networking",
        "Careers",
        "Careers",
        "Careers",
        "Business",
        "Networking",
      ][i] === answers[1],
    ) *
      2 +
    Number(
      [
        "Storytelling",
        "Problem solving",
        "Research",
        "Organising",
        "Pitching",
        "Organising",
        "Research",
        "Storytelling",
        "Problem solving",
        "Research",
        "Storytelling",
      ][i] === answers[2],
    ) *
      2;
  const matches = all
    .filter((i) => i !== 9)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
  function bookmark(i: number) {
    return (
      <button
        className="icon"
        aria-label={"Save " + items[i][0]}
        aria-pressed={saved.includes(i)}
        onClick={() =>
          save(saved.includes(i) ? saved.filter((n) => n !== i) : [...saved, i])
        }
      >
        <Bookmark fill={saved.includes(i) ? "currentColor" : "none"} />
      </button>
    );
  }
  function cards(ids: number[]) {
    return (
      <div className="cards">
        {ids.map((i) => (
          <article key={i}>
            {bookmark(i)}
            <small>{items[i][1]}</small>
            <h3>{items[i][0]}</h3>
            <p>{items[i][2]}</p>
            <button
              className="link"
              onClick={() => {
                F(i);
                dialog.current?.showModal();
              }}
            >
              View details <ArrowUpRight />
            </button>
          </article>
        ))}
      </div>
    );
  }
  function explorer(events = false) {
    const list = events ? [8, 1, 10, 9] : all;
    const results = list.filter(
      (i) =>
        (category === "All" || items[i][1] === category) &&
        items[i].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
    );
    if (sort === "A–Z")
      results.sort((a, b) => items[a][0].localeCompare(items[b][0]));
    if (sort === "Saved first")
      results.sort((a, b) => +saved.includes(b) - +saved.includes(a));
    return (
      <>
        <small>{events ? "Event directory" : "Opportunity Explorer"}</small>
        <h2>{events ? "Events & competitions" : "Explore opportunities"}</h2>
        <p>
          {events
            ? "Featured challenges and past projects. No upcoming dates confirmed here."
            : "Browse programme pathways. Check dates and availability with InteractUp."}{" "}
          <a href="#Finder">Find my matches →</a>
        </p>
        <div className="filters">
          <input
            type="search"
            aria-label="Search"
            placeholder="Search by skill or programme"
            value={query}
            onChange={(e) => Q(e.target.value)}
          />
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => K(e.target.value)}
          >
            {["All", ...list.map((i) => items[i][1])].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <select
            aria-label="Sort"
            value={sort}
            onChange={(e) => O(e.target.value)}
          >
            <option>Featured</option>
            <option>A–Z</option>
            <option>Saved first</option>
          </select>
        </div>
        {results.length ? (
          cards(results)
        ) : (
          <p role="status">
            No matches.{" "}
            <button
              onClick={() => {
                Q("");
                K("All");
              }}
            >
              Clear filters
            </button>
          </p>
        )}
      </>
    );
  }
  const tools = (
    <div className="row">
      <a className="btn primary" href="#Finder">
        <Sparkles />
        Opportunity Finder
      </a>
      <a href="#Lab" className="btn">
        <Mic />
        Confidence Lab
      </a>
      <a href="#Dashboard" className="btn">
        <LayoutDashboard />
        My dashboard
      </a>
    </div>
  );
  const community = (
    <section className="split">
      {photo}
      <div>
        <small>Community circles</small>
        <h2>Find your people</h2>
        <p>
          Join the official WhatsApp group, introduce yourself and ask for a
          speaking circle, a professional meetup or a founder discussion.
          Volunteer to lead a debate or host a conversation on a local issue.
        </p>
        <div className="row">
          <a className="btn primary" href={wa}>
            Join WhatsApp <ArrowUpRight />
          </a>
          <a className="btn" href={linkedin}>
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
  const audiences = (
    <section>
      <small>Get involved</small>
      <h2>Choose your path</h2>
      <div className="row">
        {roles.map((r) => (
          <a key={r} href={"#" + r} className="btn">
            {r} ↗
          </a>
        ))}
      </div>
    </section>
  );
  const about = (
    <>
      <small>About InteractUp</small>
      <h2>A place to practise together</h2>
      <p>
        InteractUp is a free public speaking and leadership community connecting
        students, professionals and founders across India and beyond. Its aim is
        to help people speak with confidence and turn learning into practical
        experience.
      </p>
      {[
        [
          "Start with your voice",
          "Small peer circles give new speakers a place to try an impromptu talk, debate a motion and ask for feedback.",
        ],
        [
          "Learn to lead",
          "Through campus chapters, members can facilitate a session and organise competitions with peers.",
        ],
        [
          "Take learning into the field",
          "Teams have evaluated customer service and checked stock for live projects. The wider vision is a network where people can develop their skills regardless of their discipline.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <Stats />
      <a href={official}>Figures reported by InteractUp ↗</a>
      <Suspense fallback={<p>Loading map…</p>}>
        <Network />
      </Suspense>
    </>
  );
  function content() {
    if (role >= 0)
      return (
        <>
          <small>For {page}</small>
          <h2>{routes[role][0]}</h2>
          <p>{routes[role][1]}</p>
          {role === 0 ? (
            tools
          ) : (
            <a className="btn primary" href="#Contact">
              Contact the team <ArrowUpRight />
            </a>
          )}
          {role === 1 && <Estimate />}
          <section>
            <h2>Suggested pathways</h2>
            {cards(routes[role][2].split("").map(Number))}
          </section>
          {role === 5 && community}
        </>
      );
    switch (page) {
      case "Opportunities":
        return explorer();
      case "Events":
        return explorer(true);
      case "Community":
        return (
          <>
            {community}
            {tools}
            {audiences}
          </>
        );
      case "About":
        return (
          <>
            {about}
            {audiences}
          </>
        );
      case "Contact":
        return <Contact role={sessionStorageRole()} />;
      case "Finder":
        return <Finder answers={answers} save={A} />;
      case "Lab":
        return <Lab />;
      case "Dashboard":
        return (
          <>
            <small>Personal dashboard · stored in this browser</small>
            <h2>My growth</h2>
            <p>
              {localCount()} speaking sessions completed · {saved.length}{" "}
              bookmarks
            </p>
            {tools}
            {answers.length > 0 ? (
              <>
                <Roadmap key={answers[4]} goal={answers[4]} />
                <h2>Recommended for you</h2>
                {cards(matches)}
              </>
            ) : (
              <p>
                Complete the Opportunity Finder for a roadmap and
                recommendations.
              </p>
            )}
            <section>
              <h2>Saved opportunities</h2>
              {saved.length ? (
                cards(saved)
              ) : (
                <a href="#Opportunities">Explore opportunities to save →</a>
              )}
            </section>
          </>
        );
      default:
        return (
          <>
            <div className="hero">
              <div className="intro">
                <small className="eyebrow">
                  <i />
                  Global youth community
                </small>
                <h1>
                  The Opportunity <em>Universe</em>
                </h1>
                <p>
                  Build confidence, lead real projects and connect with a global
                  community of students, professionals and founders.
                </p>
                <div className="row">
                  <a className="btn primary" href="#Opportunities">
                    Explore Opportunities <ArrowRight />
                  </a>
                  <a className="btn" href="#Community">
                    <Users /> Join the Community
                  </a>
                </div>
              </div>
              <Universe />
            </div>
            <Stats />
            <section>
              <small>Personal growth</small>
              <h2>Where will you start?</h2>
              {tools}
            </section>
            <section>
              <small>Featured initiatives</small>
              <h2>Learn by doing</h2>
              {cards([0, 2, 8])}
              <a href="#Events">All events & competitions →</a>
            </section>
            {community}
            {audiences}
            <section>
              <h2>Partner with InteractUp</h2>
              <p>
                Host a campus chapter or invite a student team to take on a
                research brief.
              </p>
              <a href="#Contact">Discuss a partnership →</a>
            </section>
          </>
        );
    }
  }
  function localCount() {
    try {
      return Number(localStorage.getItem("practice"));
    } catch {
      return practice;
    }
  }
  const lastRole = useRef("General");
  function sessionStorageRole() {
    return lastRole.current;
  }
  if (role >= 0) lastRole.current = page;
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") M(false);
        }}
      >
        <div className="wrap bar">
          <Brand />
          <nav className={menu ? "open" : ""} onClick={() => M(false)}>
            {[...nav, "Finder", "Dashboard", "Lab", "Contact", ...roles].map(
              (r, i) => (
                <a
                  className={i > 4 ? "mobile" : ""}
                  aria-current={page === r ? "page" : undefined}
                  key={r}
                  href={"#" + r}
                >
                  {r}
                </a>
              ),
            )}
          </nav>
          <div className="actions">
            <button
              className="icon"
              aria-label="Toggle theme"
              onClick={() => B(!light)}
            >
              {light ? <Moon /> : <Sun />}
            </button>
            <a className="btn primary" href="#Dashboard">
              Dashboard <ArrowUpRight />
            </a>
            <button
              className="icon mobile"
              aria-label="Menu"
              aria-expanded={menu}
              onClick={() => M(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main
        tabIndex={-1}
        key={page}
        className={"wrap " + (page === "Home" ? "home" : "inside")}
      >
        {content()}
      </main>
      <footer className="wrap">
        <Brand />
        <div className="row">
          <a href="#About">About</a>
          <a href="#Contact">Contact & FAQ</a>
          <a href={official}>Official website ↗</a>
        </div>
        <p>
          Independent Nexus hackathon concept · Illustrative AI imagery ·
          Preferences and progress stay in your browser.
        </p>
      </footer>
      <dialog ref={dialog} aria-label="Opportunity details">
        <button
          className="icon close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {d && (
          <>
            <small>{d[1]}</small>
            <h2>{d[0]}</h2>
            <p>{d[3]}</p>
            <div className="row">
              {bookmark(detail)}
              <a
                className="btn primary"
                href={
                  detail === 8
                    ? nexus
                    : detail === 6
                      ? "#Colleges"
                      : detail === 9
                        ? "#About"
                        : detail === 0
                          ? "#Lab"
                          : "#Contact"
                }
                onClick={() => dialog.current?.close()}
              >
                {detail === 8
                  ? "Check registration ↗"
                  : detail === 6
                    ? "Plan a visit"
                    : detail === 9
                      ? "See network"
                      : detail === 0
                        ? "Try Confidence Lab"
                        : "Ask about availability"}
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
