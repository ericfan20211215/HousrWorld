export default function AboutPage() {
  const sponsors = [
    {
      id: 1,
      name: "Google Cloud",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg",
    },
    {
      id: 2,
      name: "Amazon Web Services",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    },
    {
      id: 3,
      name: "OpenAI",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/OpenAI_Logo.svg",
    },
    {
      id: 4,
      name: "MongoDB",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg",
    },
  ];

  return (
    <div className="about-page">
      <section className="intro-section">
        <h1>About Housr wrlds</h1>
        <p>
          <strong>Housr wrlds</strong> is a technology-first housing finance
          platform built to connect data, location, and affordability into one
          intelligent ecosystem. We integrate financial analytics, geospatial
          intelligence, and dynamic credit systems to help users manage rent,
          track expenses, and unlock benefits within their local communities.
        </p>
        <p>
          Our system is designed for scalability and precision — built on
          modular APIs and real-time computation engines to deliver instant
          insights and localized financial optimization.
        </p>
      </section>

      <section className="values-section">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>Engineering First</h3>
            <p>
              Every problem is solved through structured data, clean
              architecture, and measurable outcomes.
            </p>
          </div>
          <div className="value-card">
            <h3>Transparency</h3>
            <p>
              We believe in systems that provide users full visibility and
              control over their financial data and transactions.
            </p>
          </div>
          <div className="value-card">
            <h3>Scalability</h3>
            <p>
              From a single apartment to global deployments, our design supports
              rapid scaling with minimal friction.
            </p>
          </div>
          <div className="value-card">
            <h3>Sustainability</h3>
            <p>
              We aim to optimize not just economics — but also environmental and
              social impact through data-driven efficiency.
            </p>
          </div>
        </div>
      </section>

      <section className="sponsors-section">
        <h2>Our Sponsors</h2>
        <div className="sponsor-grid">
          {sponsors.map((s) => (
            <div key={s.id} className="sponsor-card">
              <img src={s.logo} alt={s.name} />
              <h4>{s.name}</h4>
            </div>
          ))}
        </div>
      </section>

      <footer className="about-footer">
        <p>
          © 2025 Housr wrlds Technologies. Built by a team of engineers
          dedicated to redefining the economics of housing.
        </p>
      </footer>
    </div>
  );
}
