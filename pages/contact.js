import Head from "next/head";
import Layout from "../components/Layout";
import { useState } from "react";

const faqs = [
  {
    question: "How long does it take to receive the audit?",
    answer:
      "Usually within 24–48 working hours after you submit the form, depending on queue.",
  },
  {
    question: "Is the audit really free?",
    answer:
      "Yes. The video & roadmap are completely free. You can choose to implement them yourself or partner with SEOcial.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. Campaigns can be run globally and meetings can be done over Zoom/Google Meet.",
  },
];

export default function Contact() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(index === openIndex ? -1 : index);
  };

  return (
    <Layout>
      <Head>
        <title>Contact &amp; Free Audit | SEOcial Digital Marketing</title>
        <meta
          name="description"
          content="Book a free growth audit with SEOcial and get a personalized 3–5 minute audit video and roadmap for your brand."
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
                <span className="badge-pill">Get in Touch</span>
                <span>Free 3–5 minute audit video</span>
              </div>
              <h1 className="hero-title">
                Book Your <span className="highlight">Free Growth Audit</span>.
              </h1>
              <p className="hero-sub">
                Share a few details and we’ll send a personalized video audit +
                written roadmap outlining how SEOcial can unlock growth for your
                brand.
              </p>
              <div className="hero-meta">
                <span>
                  <strong>Includes:</strong> SEO review, ads review, social
                  review
                </span>
                <span>
                  <strong>No obligation:</strong> You can implement it yourself
                  or with us.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrapper">
          <div className="contact-grid">
            <div className="contact-card">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "Form submitted! (Connect this to email/CRM in production.)"
                  );
                }}
              >
                <div className="field">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" placeholder="Your name" required />
                </div>

                <div className="field">
                  <label htmlFor="business">Business / Brand Name</label>
                  <input
                    type="text"
                    id="business"
                    placeholder="Your business name"
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="phone">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="+91-XXXXXXXXXX"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="service">What do you need help with?</label>
                  <select id="service">
                    <option>SEO + Organic Growth</option>
                    <option>Meta Ads / Social Ads</option>
                    <option>Google Ads</option>
                    <option>Full Performance Marketing</option>
                    <option>Social Media Management</option>
                    <option>Branding &amp; Website</option>
                    <option>Not sure – need guidance</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="message">Tell us about your goals</label>
                  <textarea
                    id="message"
                    placeholder="Where are you now and where do you want to be in the next 3–6 months?"
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Get My Free Audit
                </button>
                <small
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--muted)",
                    marginTop: "0.3rem",
                    display: "block",
                  }}
                >
                  Form submission handling will be connected to your email / CRM
                  by your developer (or we can help set it up).
                </small>
              </form>
            </div>

            <div>
              <p className="contact-meta">
                Prefer talking directly? <br />
                <strong>Call / WhatsApp: +91-XXXXXXXXXX</strong>
                <br />
                <span>Email: contact@seocial.in</span>
              </p>
              <p className="contact-meta">
                Availability: Monday – Saturday, 10:00 AM – 7:00 PM (IST)
              </p>

              <div className="contact-highlight">
                <strong>Bonus:</strong> Along with your audit, you’ll receive
                our mini-guide:
                <em> “10 Marketing Mistakes That Are Killing Your Growth”</em>{" "}
                tailored to your brand.
              </div>

              <div style={{ marginTop: "1.4rem" }}>
                <div className="section-kicker">FAQs</div>
                <div className="faq-list">
                  {faqs.map((faq, index) => (
                    <div
                      key={faq.question}
                      className={`faq-item ${
                        openIndex === index ? "open" : ""
                      }`}
                    >
                      <div
                        className="faq-header"
                        onClick={() => toggleFaq(index)}
                      >
                        <span>{faq.question}</span>
                        <span className="faq-toggle">+</span>
                      </div>
                      <div className="faq-body">{faq.answer}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
