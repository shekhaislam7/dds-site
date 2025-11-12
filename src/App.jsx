import { Routes, Route, NavLink } from "react-router-dom";
import HomePage from "./pages/HomePage";

export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Future routes:
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/government-contracting" element={<GovContractingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        */}
      </Routes>
    </SiteLayout>
  );
}

function SiteLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <img
              src="/directdigitalservices_logo.jpeg"
              alt="Direct Digital Services logo"
              className="h-10 w-auto"
            />
            <span className="font-semibold tracking-tight">Direct Digital Services</span>
          </NavLink>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <NavLink to="/" className="hover:text-slate-600">
              Home
            </NavLink>
            <NavLink to="/services" className="hover:text-slate-600">
              Services
            </NavLink>
            <NavLink to="/government-contracting" className="hover:text-slate-600">
              Gov Contracting
            </NavLink>
            <NavLink to="/contact" className="hover:text-slate-600">
              Contact
            </NavLink>
          </nav>

          {/* Call to action */}
          <NavLink
            to="/contact"
            className="inline-flex items-center rounded-xl border border-slate-900 px-3 py-2 text-sm font-medium hover:bg-slate-900 hover:text-white transition"
          >
            Start a project
          </NavLink>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white mt-16 border-t border-slate-700">
        <div className="mx-auto max-w-7xl px-4 py-12 grid md:grid-cols-3 gap-8 text-sm">
          {/* Company Info */}
          <div>
            <div className="font-semibold text-white">Direct Digital Services</div>
            <p className="mt-2 text-slate-300">
              AI • Automation • Web & App Dev • Digital Marketing • Information Technology • Cyber Security • Cloud Migration • Data Engineering
            </p>
            <p className="mt-2 text-slate-400">
              Helping businesses and government teams modernize through intelligent automation and digital experiences.
            </p>
          </div>

          {/* Procurement / NAICS */}
          <div>
            <div className="font-semibold text-white">Procurement</div>
            <ul className="mt-2 space-y-2 text-slate-300">
              <li>Minority-owned / Small Business</li>
              <li>NAICS: 541511, 541512, 541519, 518210, 541613</li>
              <li>Location: Westville, NJ • Philadelphia, PA</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="font-semibold text-white">Contact</div>
            <ul className="mt-2 space-y-2 text-slate-300">
              <li>
                <a href="mailto:directdigitalservices1@gmail.com" className="hover:text-white">
                  directdigitalservices1@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:8564263284" className="hover:text-white">
                  856.426.3284
                </a>
              </li>
              <li>Mon–Fri: 9:00 AM – 6:00 PM EST</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-700 py-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Direct Digital Services. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

