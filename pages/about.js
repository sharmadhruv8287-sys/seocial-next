import Head from "next/head";
import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About | SEOcial Digital Marketing Agency</title>
        <meta
          name="description"
          content="Learn more about SEOcial, a bold digital marketing agency focused on performance, transparency and fast growth."
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <section className="hero">
        <div className="wrapper">
          <div className="hero-inner">
            <div>
              <div className="badge">
                <span className="badge-pill">About SEOcial</span>
                <span>Bold, performance-driven marketing</span>
              </div>
              <h1 className="hero-title">
                We Don’t Just Market.{" "}
                <span className="highlight">We Engineer Growth.</span>
              </h1>
              <p className="hero-sub">
                SEOcial is built for businesses that want fast, measurable,
                powerful results. We combine SEO, ads, content, and brand
                strategy into one integrated growth engine.
              </p>
              <div className="hero-meta">
                <span>
                  <strong>Mission:</strong> Help brands grow with transparency,
                  speed & innovation.
                </span>
                <span>
                  <strong>Vision:</strong> Become India’s most result-driven
                  growth agency.
                </span>
              </div>
            </div>

            <aside className="hero-card">
              <div className="hero-card-title">What We Stand For</div>
              <ul className="list">
                <li>
                  <span className="icon">✅</span>
                  <div>
                    <strong>Performance First</strong>
                    <div>
                      Every strategy is tied to actual numbers: leads, ROAS,
                      revenue—not vanity metrics.
                    </div>
                  </div>
                </li>
                <li>
                  <span className="icon">🔍</span>
                  <div>
                    <strong>Clarity & Transparency</strong>
                    <div>
                      Simple reports, clear roadmaps, and honest communication.
                    </div>
                  </div>
                </li>
                <li>
                  <span className="icon">💡</span>
                  <div>
                    <strong>Innovation</strong>
                    <div>
                      We adapt fast—trends, platforms, audience behaviour.
                    </div>
                  </div>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section>
        <div className="wrapper">
          <div className="grid-two">
            <div>
              <div className="section-kicker">Who We Work With</div>
              <h2 className="section-title">Brands That Want Serious Growth</h2>
              <p className="section-sub">
                SEOcial is ideal for brands that are done experimenting and are
                ready to build real growth systems.
              </p>
              <div className="chip-row">
                <span className="chip">Real Estate Developers</span>
                <span className="chip">Clinics & Healthcare</span>
                <span className="chip">D2C & E-commerce</span>
                <span className="chip">Coaches & Consultants</span>
                <span className="chip">Local Businesses</span>
                <span className="chip">Service Providers</span>
              </div>
            </div>

            <div>
              <div className="section-kicker">Our Approach</div>
              <h2 className="section-title">Simple, Structured, Data-Backed</h2>
              <ul className="list">
                <li>
                  <span className="icon">1️⃣</span>
                  <div>
                    <strong>Audit & Discovery</strong>
                    <div>
                      We deeply understand your offers, audience, past campaigns
                      and current systems.
                    </div>
                  </div>
                </li>
                <li>
                  <span className="icon">2️⃣</span>
                  <div>
                    <strong>Strategy & Roadmap</strong>
                    <div>
                      A clear 30–90 day plan combining SEO, Ads and Content.
                    </div>
                  </div>
                </li>
                <li>
                  <span className="icon">3️⃣</span>
                  <div>
                    <strong>Execution & Optimization</strong>
                    <div>
                      Launch campaigns, test variations and scale what works.
                    </div>
                  </div>
                </li>
                <li>
                  <span className="icon">4️⃣</span>
                  <div>
                    <strong>Reporting & Scale</strong>
                    <div>
                      Weekly reports + monthly strategy calls to keep scaling.
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrapper">
          <div className="section-header">
            <div>
              <div className="section-kicker">Guarantee</div>
              <h2 className="section-title">Our Growth Guarantee</h2>
            </div>
            <p className="section-sub">
              If we don’t deliver the agreed KPIs within the set time (with
              proper budgets & execution freedom), your next month’s fee is
              free.
            </p>
          </div>

          <div className="card">
            <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
              We created the Growth Guarantee because we were tired of
              “fluffy” marketing. If we’re not confident enough to share risk
              with you, we shouldn’t be managing your growth. It’s that
              simple.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
