import Link from "next/link";
import { AppShell } from "../../components/layout/AppShell";

const featuredSchools = [
  {
    name: "Green Valley International School",
    location: "Whitefield, Bengaluru",
    board: "CBSE",
    fees: "₹1.8L - ₹2.6L",
    tags: ["Day school", "STEM labs", "Transport"],
    rating: "4.8"
  },
  {
    name: "Sunrise World Academy",
    location: "Gurugram Sector 57",
    board: "IB + IGCSE",
    fees: "₹3.2L - ₹4.9L",
    tags: ["Boarding", "Robotics", "Counselling"],
    rating: "4.7"
  },
  {
    name: "Oakridge Public School",
    location: "Andheri West, Mumbai",
    board: "ICSE",
    fees: "₹2.1L - ₹3.4L",
    tags: ["Sports", "Arts", "Safety"],
    rating: "4.6"
  }
];

const filters = ["CBSE", "ICSE", "IB", "Boarding", "Girls", "Under ₹2L"];
const stats = [
  ["25K+", "verified schools"],
  ["120+", "cities covered"],
  ["8L+", "parent enquiries"],
  ["24 hr", "AI content cache"]
];

export default function MarketingHomePage() {
  return (
    <AppShell title="Beautiful AI school discovery platform">
      <section className="school-hero">
        <div className="hero-copy">
          <span className="eyebrow">AI-powered admissions discovery</span>
          <h2>Find the right school with clarity, confidence, and beautiful comparisons.</h2>
          <p>
            A polished Edustoke-style experience for parents to search schools by city, board,
            fees, facilities, and admissions fit — enriched with AI-generated guides and FAQs.
          </p>
          <div className="search-panel" aria-label="School search form preview">
            <div>
              <label>City or area</label>
              <strong>Bengaluru</strong>
            </div>
            <div>
              <label>Board</label>
              <strong>CBSE / ICSE</strong>
            </div>
            <Link href="/bots" className="btn primary">Explore schools</Link>
          </div>
          <div className="filter-row">
            {filters.map((filter) => <span key={filter}>{filter}</span>)}
          </div>
        </div>

        <div className="hero-visual" aria-label="Featured school discovery preview">
          <div className="floating-card admissions-card">
            <span>Admission season</span>
            <strong>Jan - Mar 2026</strong>
          </div>
          <div className="school-browser-card">
            <div className="browser-topline">
              <span className="dot red" />
              <span className="dot amber" />
              <span className="dot green" />
              <b>SchoolMatch AI</b>
            </div>
            {featuredSchools.map((school) => (
              <article className="mini-school-card" key={school.name}>
                <div className="school-logo">{school.name.charAt(0)}</div>
                <div>
                  <h3>{school.name}</h3>
                  <p>{school.location} · {school.board}</p>
                  <div className="tag-strip">
                    {school.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
                <div className="score-pill">★ {school.rating}</div>
              </article>
            ))}
          </div>
          <div className="floating-card compare-card">
            <span>AI summary</span>
            <strong>3 schools shortlisted</strong>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map(([value, label]) => (
          <div className="stat-card" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="experience-grid">
        <div className="card feature-card large">
          <span className="eyebrow">Dynamic pages</span>
          <h2>AI-written school profiles that stay factual and parent-friendly.</h2>
          <p>
            Generate overviews, highlights, admission guidance, FAQs, and SEO metadata from verified
            school data while avoiding invented claims, rankings, or fee details.
          </p>
        </div>
        <div className="card feature-card">
          <h3>Smart filters</h3>
          <p>Refine by board, distance, fee range, campus type, gender, facilities, hostel, and transport.</p>
        </div>
        <div className="card feature-card">
          <h3>Compare mode</h3>
          <p>Help parents compare academics, facilities, admissions, and fees in a calm side-by-side view.</p>
        </div>
      </section>
    </AppShell>
  );
}
