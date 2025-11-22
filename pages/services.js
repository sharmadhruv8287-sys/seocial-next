import Head from "next/head";
import Layout from "../components/Layout";

export default function Services() {
  return (
    <Layout>
      <Head>
        <title>Services &amp; Pricing | SEOcial Digital Marketing</title>
        <meta
          name="description"
          content="Explore SEOcial's services: SEO, Meta Ads, Google Ads, Social Media Management, Content Creation, Website Development, Branding & Performance Marketing with clear pricing tiers."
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
                <span className="badge-pill">Services</span>
                <span>SEO • Ads • Social • Performance</span>
              </div>
              <h1 className="hero-title">
                Full-Funnel <span className="highlight">Digital Growth</span>{" "}
                Under One Roof.
              </h1>
              <p className="hero-sub">
                From search to social to performance marketing, SEOcial builds
                systems that attract, convert and retain your best customers.
              </p>
              <div className="hero-actions">
                <a href="/contact" className="btn btn-primary">
                  Get a Custom Plan
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section>
        <div className="wrapper">
          <div className="section-header">
            <div>
              <div className="section-kicker">Core Services</div>
              <h2 className="section-title">What SEOcial Does for You</h2>
            </div>
            <p className="section-sub">
              Every service is designed to plug into a performance-focused
              marketing stack—not random campaigns.
            </p>
          </div>

          <div className="services-grid">
            <article className="card">
              <div className="pill">SEO Growth</div>
              <h3>SEO</h3>
              <p>
                On-page, off-page, local and technical SEO to grow search
                visibility and organic traffic.
              </p>
              <ul>
                <li>Keyword research &amp; mapping</li>
                <li>On-page optimization</li>
                <li>Link building strategy</li>
                <li>Technical audits &amp; fixes</li>
              </ul>
            </article>

            <article className="card">
              <div className="pill">Paid Social</div>
              <h3>Meta Ads</h3>
              <p>
                Facebook &amp; Instagram campaigns focussed on leads and
                sales—not just reach.
              </p>
              <ul>
                <li>Lead generation funnels</li>
                <li>Retargeting warm audiences</li>
                <li>Creative testing &amp; scaling</li>
                <li>Daily/weekly optimizations</li>
              </ul>
            </article>

            <article className="card">
              <div className="pill">Intent Traffic</div>
              <h3>Google Ads</h3>
              <p>
                Capture people already searching for your services and convert
                them efficiently.
              </p>
              <ul>
                <li>Search &amp; Performance Max</li>
                <li>Conversion tracking setup</li>
                <li>Negative keyword strategy</li>
                <li>Landing page testing</li>
              </ul>
            </article>

            <article className="card">
              <div className="pill">Brand Presence</div>
              <h3>Social Media Management</h3>
              <p>
                Consistent content to build authority and stay top-of-mind with
                your audience.
              </p>
              <ul>
                <li>Monthly content calendar</li>
                <li>Posts + reels + stories</li>
                <li>Brand tone &amp; messaging</li>
                <li>Insights &amp; iteration</li>
              </ul>
            </article>

            <article className="card">
              <div className="pill">Content Engine</div>
              <h3>Content Creation</h3>
              <p>
                Scroll-stopping creatives, reels and carousels designed for
                engagement &amp; conversion.
              </p>
              <ul>
                <li>Reel scripting &amp; editing</li>
                <li>Carousel &amp; post design</li>
                <li>Ad creatives</li>
                <li>Brand storytelling</li>
              </ul>
            </article>

            <article className="card">
              <div className="pill">Conversion-First</div>
              <h3>Website Development</h3>
              <p>
                Fast, responsive, conversion-focused landing pages and business
                websites.
              </p>
              <ul>
                <li>Landing pages &amp; funnels</li>
                <li>Corporate &amp; service sites</li>
                <li>Mobile &amp; speed optimization</li>
                <li>SEO-friendly structure</li>
              </ul>
            </article>

            <article className="card">
              <div className="pill">Brand Identity</div>
              <h3>Branding</h3>
              <p>
                A strong visual and verbal identity that makes your brand
                instantly recognisable.
              </p>
              <ul>
                <li>Logo &amp; visual direction</li>
                <li>Color &amp; typography system</li>
                <li>Brand messaging guide</li>
                <li>Social media brand kit</li>
              </ul>
            </article>

            <article className="card">
              <div className="pill">Performance</div>
              <h3>Performance Marketing</h3>
              <p>
                End-to-end paid growth, from cold traffic to loyal repeat
                buyers.
              </p>
              <ul>
                <li>Funnel mapping &amp; strategy</li>
                <li>Cross-channel campaigns</li>
                <li>ROAS &amp; CPL optimization</li>
                <li>Deep analytics reporting</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section>
        <div className="wrapper">
          <div className="section-header">
            <div>
              <div className="section-kicker">Pricing</div>
              <h2 className="section-title">Choose Your Growth Level</h2>
            </div>
            <p className="section-sub">
              Transparent pricing ranges based on complexity, ad spend and
              scope. Custom retainers available.
            </p>
          </div>

          <div className="pricing-grid">
            <article className="card price-card">
              <div className="price-header">
                <div className="price-name">Starter</div>
                <div className="price-tag">For new brands</div>
              </div>
              <div className="price">
                ₹18,000 – ₹25,000 <span>/ month</span>
              </div>
              <p className="price-benefits">
                Build your digital foundation and start capturing real demand.
              </p>
              <ul className="price-list">
                <li>SEO audit &amp; essentials</li>
                <li>On-page optimization</li>
                <li>8 social posts / month</li>
                <li>Monthly performance report</li>
              </ul>
              <a href="/contact" className="btn btn-ghost">
                Start with Starter
              </a>
            </article>

            <article className="card price-card highlight">
              <div className="price-header">
                <div className="price-name">Growth</div>
                <div className="price-tag">Most popular</div>
              </div>
              <div className="price">
                ₹35,000 – ₹50,000 <span>/ month</span>
              </div>
              <p className="price-benefits">
                SEO + Meta Ads + Content—the core engine for predictable lead
                flow.
              </p>
              <ul className="price-list">
                <li>Full SEO implementation</li>
                <li>Meta Ads management</li>
                <li>12 posts + 2 reels / month</li>
                <li>Lead funnel setup</li>
                <li>Weekly performance reporting</li>
              </ul>
              <a href="/contact" className="btn btn-primary">
                Scale with Growth
              </a>
            </article>

            <article className="card price-card">
              <div className="price-header">
                <div className="price-name">Performance</div>
                <div className="price-tag">Aggressive scaling</div>
              </div>
              <div className="price">
                ₹60,000 – ₹1,20,000 <span>/ month</span>
              </div>
              <p className="price-benefits">
                Full-funnel performance marketing for brands ready to dominate.
              </p>
              <ul className="price-list">
                <li>SEO + Meta + Google Ads</li>
                <li>Advanced analytics &amp; tracking</li>
                <li>12–16 posts + 4 reels / month</li>
                <li>Landing page / funnel build</li>
                <li>Priority support &amp; strategy calls</li>
              </ul>
              <a href="/contact" className="btn btn-ghost">
                Talk About Performance
              </a>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
