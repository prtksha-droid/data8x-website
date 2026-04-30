import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Linkedin } from "lucide-react";
import SEO from "./SEO";

const navItems = [
  { label: "About", to: "/about" },
  { label: "Home", to: "/" },
  { label: "Product", to: "/product" },
  { label: "Services", to: "/services" },
  { label: "Learning", to: "/learning" },
  { label: "Blog", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
];

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SEO />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <img
  src="/logo/data8x-icon-white.png"
  alt="DATA8X"
  className="h-11 w-11 rounded-2xl object-contain bg-slate-900 p-2"
/>
            <div>
              <div className="text-2xl font-bold tracking-tight">DATA8X</div>
              <div className="text-xs text-slate-400">
                Trusted Generative AI for Enterprise
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? "text-white" : "hover:text-white"
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 font-medium text-white transition hover:bg-white/10"
            >
              Talk to DATA8X
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            className="rounded-2xl border border-white/10 p-2 text-white md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-slate-950 px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-4 text-sm text-slate-300">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="hover:text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}

              <Link
                to="/contact"
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-medium text-white"
                onClick={() => setMobileOpen(false)}
              >
                Talk to DATA8X
              </Link>
            </nav>
          </div>
        )}
      </header>

      {children}

      <footer className="border-t border-white/10 bg-slate-950/90">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="text-2xl font-bold tracking-tight">DATA8X</div>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
              Accelerating data and AI initiatives with trusted generative AI,
              governance, and a responsible enterprise approach.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Quick Links
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <Link to="/about" className="block hover:text-white">
                About
              </Link>
              <Link to="/solutions" className="block hover:text-white">
                Solutions
              </Link>
              <Link to="/responsible-ai" className="block hover:text-white">
                Responsible AI
              </Link>
              <Link to="/privacy" className="block hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="block hover:text-white">
                Terms of Use
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <p>Chapel Hill, North Carolina</p>
              <a href="mailto:info@data8x.com" className="block hover:text-white">
                info@data8x.com
              </a>
              <a
                href="https://www.linkedin.com/company/data8x/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <Link to="/privacy" className="block hover:text-white">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-slate-500">
          © 2026 DATA8X. All rights reserved.
        </div>
      </footer>
    </div>
  );
}