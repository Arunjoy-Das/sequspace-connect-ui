import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowLeft } from "lucide-react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4";

const NAV_LINKS = [
  { label: "Meetings", path: "/meetings" },
  { label: "Streaming", path: "/streaming" },
  { label: "Webinars", path: "/webinars" },
  { label: "Podcasts", path: "/podcasts" },
  { label: "Analytics", path: "/analytics" },
];

function SequConnectLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="128" cy="128" r="16" fill="#14B8A6" />
      <circle cx="64" cy="64" r="12" fill="#1E40AF" />
      <circle cx="192" cy="64" r="12" fill="#1E40AF" />
      <circle cx="64" cy="192" r="12" fill="#F59E0B" />
      <circle cx="192" cy="192" r="12" fill="#1E40AF" />
      <line x1="128" y1="128" x2="67" y2="67" stroke="#1E40AF" strokeWidth="6" strokeLinecap="round" />
      <line x1="128" y1="128" x2="189" y2="67" stroke="#14B8A6" strokeWidth="6" strokeLinecap="round" />
      <line x1="128" y1="128" x2="67" y2="189" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
      <line x1="128" y1="128" x2="189" y2="189" stroke="#1E40AF" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        src={VIDEO_URL}
        className="fixed inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      />

      {/* Bottom Blur Overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 45%)",
          maskImage: "linear-gradient(to top, black 0%, transparent 45%)",
        }}
      />

      {/* Content */}
      <div className="relative w-full h-full flex flex-col" style={{ zIndex: 10 }}>
        {/* Navbar */}
        <nav className="relative flex justify-between items-center px-4 sm:px-6 md:px-12 py-4 md:py-6">
          <div className="flex items-center gap-3">
            {location.pathname !== "/" && (
              <Link to="/" className="w-8 h-8 rounded-full liquid-glass flex items-center justify-center text-white shrink-0 animate-blur-fade-up" style={{ animationDelay: "0ms" }}>
                <ArrowLeft size={16} />
              </Link>
            )}
            <Link to="/" className="flex items-center gap-2 h-8 md:h-10 animate-blur-fade-up" style={{ animationDelay: "0ms" }}>
              <SequConnectLogo />
              <span className="text-white font-bold text-xl md:text-2xl tracking-tight">
                SequConnect
              </span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm hover:text-gray-300 transition-colors animate-blur-fade-up ${
                  location.pathname === link.path ? "text-white font-medium" : "text-white/80"
                }`}
                style={{ animationDelay: `${100 + i * 50}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/signin"
              className="hidden sm:flex items-center gap-2 liquid-glass text-white text-sm px-4 md:px-6 py-2 rounded-full animate-blur-fade-up"
              style={{ animationDelay: "350ms" }}
            >
              <span>Sign In</span>
            </Link>
            <Link
              to="/getstarted"
              className="hidden sm:flex items-center gap-2 bg-white text-black text-sm font-medium px-4 md:px-6 py-2 rounded-full hover:bg-gray-200 transition-colors animate-blur-fade-up"
              style={{ animationDelay: "400ms" }}
            >
              <span>Get Started</span>
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-white animate-blur-fade-up"
              style={{ animationDelay: "350ms" }}
            >
              <div className="relative w-5 h-5">
                <Menu size={20} className={`absolute inset-0 transition-all duration-500 ease-out ${menuOpen ? "rotate-180 opacity-0 scale-50" : "rotate-0 opacity-100 scale-100"}`} />
                <X size={20} className={`absolute inset-0 transition-all duration-500 ease-out ${menuOpen ? "rotate-0 opacity-100 scale-100" : "-rotate-180 opacity-0 scale-50"}`} />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-[72px] left-0 right-0 z-40 bg-gray-900/95 backdrop-blur-lg border-t border-b border-gray-800 shadow-2xl transition-all duration-500 ease-out ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"}`}>
          <div className="flex flex-col py-2">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`py-3 px-6 text-white text-sm rounded-lg hover:bg-gray-800/50 transition-all duration-500 ${menuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
                style={{ transitionDelay: menuOpen ? `${i * 50}ms` : "0ms" }}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3 px-6 py-4 border-t border-gray-800 sm:hidden">
            <Link to="/signin" onClick={() => setMenuOpen(false)} className="flex-1 liquid-glass text-white text-sm font-medium px-4 py-2.5 rounded-full text-center">
              Sign In
            </Link>
            <Link to="/getstarted" onClick={() => setMenuOpen(false)} className="flex-1 bg-white text-black text-sm font-medium px-4 py-2.5 rounded-full hover:bg-gray-200 transition-colors text-center">
              Get Started
            </Link>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
