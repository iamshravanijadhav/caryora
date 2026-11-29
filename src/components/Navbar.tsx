import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, Moon, Sun, User, X } from "lucide-react";
import { CaryoraLogo } from "./CelestialArt";
import { useCaryora } from "../context/CaryoraContext";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/discover", label: "Discover" },
  { to: "/roadmap", label: "My Roadmap" },
  { to: "/progress", label: "My Progress" },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, profile } = useCaryora();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = profile?.name
    ? profile.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || "")
        .join("")
    : "";

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md theme-surface"
      style={{
        backgroundColor:
          theme === "dark"
            ? "rgba(23, 21, 43, 0.86)"
            : "rgba(245, 240, 232, 0.88)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* LEFT: Logo & Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus:outline-none focus-visible:ring-2 rounded-md"
          style={{ outlineColor: "var(--accent-primary)" }}
        >
          <CaryoraLogo />
        </Link>

        {/* CENTRE: Minimal Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive ? "font-semibold" : "hover:opacity-85"
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? "var(--text-main)" : "var(--text-secondary)",
                backgroundColor: isActive
                  ? "var(--accent-primary-soft)"
                  : "transparent",
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT: Profile Avatar + Moon/Sun Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/onboarding"
            title={
              profile
                ? `${profile.name} — Edit profile`
                : "Set up your student profile"
            }
            aria-label={profile ? "Edit student profile" : "Create student profile"}
            className="w-8 h-8 rounded-full border flex items-center justify-center text-xs font-semibold theme-surface hover:scale-105 transition-transform"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-color)",
              color: "var(--text-main)",
            }}
          >
            {initials ? initials : <User className="w-4 h-4" strokeWidth={1.75} />}
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Dark mode active. Switch to light mode"
                : "Light mode active. Switch to dark mode"
            }
            title={
              theme === "dark" ? "Dark mode (click for Light)" : "Light mode (click for Dark)"
            }
            className="w-8 h-8 rounded-full border flex items-center justify-center theme-surface cursor-pointer hover:scale-105 transition-transform"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
              color: theme === "dark" ? "var(--planet-beige)" : "var(--accent-primary)",
            }}
            data-testid="theme-toggle"
          >
            {theme === "dark" ? (
              <Moon className="w-4 h-4" strokeWidth={1.8} />
            ) : (
              <Sun className="w-4 h-4" strokeWidth={1.8} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden w-8 h-8 rounded-lg border flex items-center justify-center theme-surface cursor-pointer"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
              color: "var(--text-main)",
            }}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-3 space-y-1 theme-surface"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderColor: "var(--border-color)",
          }}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium"
              style={({ isActive }) => ({
                color: isActive ? "var(--text-main)" : "var(--text-secondary)",
                backgroundColor: isActive
                  ? "var(--accent-primary-soft)"
                  : "transparent",
              })}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/onboarding"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium"
            style={{ color: "var(--accent-primary)" }}
          >
            {profile ? `Profile (${profile.name})` : "Start Onboarding"}
          </Link>
        </div>
      )}
    </header>
  );
};
