import Head from "next/head";
import Layout from "../components/Layout";

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>SEOcial | Bold Digital Growth Agency</title>
        <meta
          name="description"
          content="SEOcial is a bold, performance-driven digital marketing agency specializing in SEO, Meta Ads, Google Ads, Social Media, Branding, Websites & Performance Marketing."
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      {/* Hero */}
      <section className="hero">
        <div className="wrapper">
          <div className="hero-inner">
            <div>
              <div className="badge">
                <span className="badge-pill">New-Age Digital Growth</span>
                <span>SEO • Ads • Social • Performance</span>
              </div>
              <h1 className="hero-title">
                Transform <span className="highlight">Clicks</span> Into
                <span className="highlight"> Customers</span>.
              </h1>
              <p className="hero-sub">
                SEOcial is a bold, performance-driven digital marketing agency
                helping brands turn attention into measurable revenue with SEO,
                Meta Ads, Google Ads & Social Media.
              </p>

              <div className="hero-actions">
                <a href="/contact" className="btn btn-primary">
                  🚀 Book Free Growth Audit
                </a>
                <a href="/services" className="btn btn-ghost">
                  View Services
                </a>
              </div>

              <div className="hero-meta">
                <span>
                  <strong>30–60 day</strong> visible results
                </span>
                <span>
                  <strong>Growth Guarantee:</strong> next month free if we fail
                </span>
              </div>
            </div>

            <aside className="hero-card">
              <div className="hero-card-title">SEOcial Growth Snapshot</div>
              <div className="hero-metrics">
                <div>
                  <div className="metric-label">Average Lead Increase</div>
                  <div className="metric-value">+120%</div>
                  <div className="metric-label">across campaigns</div>
                </div>
                <div>
                  <div className="metric-label">Ad ROAS</div>
                  <div className="metric-value">3–7x</div>
                  <div className="metric-label">performance focus</div>
                </div>
                <div>
                  <div className="metric-label">Reporting</div>
                  <div className="metric-value">Weekly</div>
                  <div className="metric-label">transparent updates</div>
                </div>
              </div>

              <div className="hero-taglist">
                <span className="hero-tag">SEO</span>
                <span className="hero-tag">Meta Ads</span>
                <span className="hero-tag">Google Ads</span>
                <span className="hero-tag">Social Media Management</span>
                <span className="hero-tag">Branding</span>
                <span className="hero-tag">Performance Marketing</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Mini services teaser */}
      <section>
        <div className="wrapper">
          <div className="section-header">
            <div>
              <div className="section-kicker">What We Do</div>
              <h2 className="section-title">Full-Funnel Digital Growth</h2>
            </div>
            <p className="section-sub">
              From ranking on Google to converting cold traffic into loyal
              customers—SEOcial builds a complete revenue engine for your
              business.
            </p>
          </div>
          <div className="services-grid">
            <article className="card">
              <div className="pill">SEO</div>
              <h3>SEO Growth</h3>
              <p>
                On-page, off-page, technical and local SEO to boost visibility.
              </p>
            </article>
            <article className="card">
              <div className="pill">Ads</div>
              <h3>Meta &amp; Google Ads</h3>
              <p>
                High-intent ads with laser targeting and profit-focused
                optimization.
              </p>
            </article>
            <article className="card">
              <div className="pill">Social</div>
              <h3>Social Media</h3>
              <p>Reels + posts that build brand and drive action, not just likes.</p>
            </article>
            <article className="card">
              <div className="pill">Performance</div>
              <h3>Performance Marketing</h3>
              <p>
                Cross-channel growth systems engineered for ROAS and revenue.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Case studies preview */}
      <section>
        <div className="wrapper">
          <div className="section-header">
            <div>
              <div className="section-kicker">Case Studies</div>
              <h2 className="section-title">Proof of Performance</h2>
            </div>
            <p className="section-sub">
              A quick look at the kind of numbers SEOcial aims to deliver for
              clients across industries.
            </p>
          </div>

          <div className="cases-grid">
            <article className="card">
              <div className="case-tag">Real Estate Lead Gen</div>
              <h3>Builder Campaign – Metro City</h3>
              <p>
                Objective: Increase quality site visit bookings for luxury
                apartments.
              </p>
              <div className="case-metric">+145% qualified leads in 60 days</div>
            </article>
            <article className="card">
              <div className="case-tag">Healthcare</div>
              <h3>Multi-Speciality Clinic – Local</h3>
              <p>Objective: Boost appointment bookings and local awareness.</p>
              <div className="case-metric">3.2x ad ROAS</div>
            </article>
            <article className="card">
              <div className="case-tag">E-commerce</div>
              <h3>D2C Lifestyle Brand</h3>
              <p>
                Objective: Scale revenue profitably without burning ad budget.
              </p>
              <div className="case-metric">4.1x blended ROAS</div>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
