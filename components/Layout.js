import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Layout({ children }) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const year = new Date().getFullYear();

  const isActive = (path) => router.pathname === path;

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <div className="page">
      <header>
        <div className="wrapper">
          <nav className="nav">
            <div className="logo">
              <img
                src="/seocial-logo.png"
                alt="SEOcial logo"
                className="logo-image"
              />
              <div className="logo-text">
                <span>SEOcial</span>
                <span>Clicks to convert</span>
              </div>
            </div>

            <div className="nav-links">
              <Link href="/" className={isActive("/") ? "active" : ""}>
                Home
              </Link>
              <Link
                href="/about"
                className={isActive("/about") ? "active" : ""}
              >
                About
              </Link>
              <Link
                href="/services"
                className={isActive("/services") ? "active" : ""}
              >
                Services
              </Link>
              <Link
                href="/contact"
                className={isActive("/contact") ? "active" : ""}
              >
                Contact
              </Link>
            </div>

            <div className="nav-cta">
              <Link href="/contact" className="btn btn-ghost">
                Free Audit
              </Link>
              <Link href="/contact" className="btn btn-primary">
                Book a Call
              </Link>
              <button
                className="nav-toggle"
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                Menu
              </button>
            </div>

            {mobileOpen && (
              <div className="nav-links-mobile">
                <Link
                  href="/"
                  className={isActive("/") ? "active" : ""}
                  onClick={handleNavClick}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className={isActive("/about") ? "active" : ""}
                  onClick={handleNavClick}
                >
                  About
                </Link>
                <Link
                  href="/services"
                  className={isActive("/services") ? "active" : ""}
                  onClick={handleNavClick}
                >
                  Services
                </Link>
                <Link
                  href="/contact"
                  className={isActive("/contact") ? "active" : ""}
                  onClick={handleNavClick}
                >
                  Contact
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer>
        <div className="wrapper">
          <div className="footer-inner">
            <div>© {year} SEOcial. All rights reserved.</div>
            <div className="footer-links">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
