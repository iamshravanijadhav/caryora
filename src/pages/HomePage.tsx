import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Layers, Map, TrendingUp } from "lucide-react";
import {
  ConstellationDivider,
  HeroPlanetIllustration,
} from "../components/CelestialArt";
import { useCaryora } from "../context/CaryoraContext";

const JOURNEY_CARDS = [
  {
    title: "Career Discovery",
    description:
      "Explore technology roles matched to your strengths, curiosity, and academic background.",
    to: "/discover",
    icon: Compass,
  },
  {
    title: "Skill Insights",
    description:
      "See what you already bring to the table and which skills matter most next.",
    to: "/discover#skill-gap",
    icon: Layers,
  },
  {
    title: "Learning Roadmap",
    description:
      "Follow calm, week-by-week milestones tailored to your schedule and target timeline.",
    to: "/roadmap",
    icon: Map,
  },
  {
    title: "Progress Tracker",
    description:
      "Mark tasks complete as you learn and watch your readiness grow steadily.",
    to: "/progress",
    icon: TrendingUp,
  },
];

export const HomePage: React.FC = () => {
  const { profile } = useCaryora();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8 sm:pt-16">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p
            className="text-xs font-semibold uppercase tracking-[0.22em]"
            style={{ color: "var(--accent-primary)" }}
          >
            YOUR PERSONAL CAREER UNIVERSE
          </p>

          <h1
            className="font-serif-display text-4xl sm:text-5xl lg:text-[3.35rem] font-medium leading-[1.12]"
            style={{ color: "var(--text-main)" }}
          >
            Every great journey starts with a direction.
          </h1>

          <p
            className="text-base sm:text-lg leading-relaxed max-w-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            Discover your strengths, explore career possibilities and find your
            own path towards becoming industry-ready.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              to={profile ? "/discover" : "/onboarding"}
              className="theme-btn inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold hover:opacity-92"
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "var(--btn-text-on-accent)",
              }}
            >
              Discover my path
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/roadmap"
              className="theme-btn inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border hover:opacity-85"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
                color: "var(--text-main)",
              }}
            >
              View my roadmap
            </Link>
          </div>

          {profile && (
            <p className="text-xs pt-1" style={{ color: "var(--text-secondary)" }}>
              Welcome back, <span style={{ color: "var(--text-main)" }}>{profile.name}</span>.{" "}
              <Link
                to="/onboarding"
                className="underline underline-offset-4"
                style={{ color: "var(--accent-primary)" }}
              >
                Update profile
              </Link>
            </p>
          )}
        </div>

        <div className="lg:col-span-5">
          <HeroPlanetIllustration />
        </div>
      </section>

      <ConstellationDivider className="my-14" />

      {/* Four Simple Feature Cards */}
      <section className="space-y-8">
        <div className="max-w-xl space-y-2">
          <h2
            className="font-serif-display text-2xl sm:text-3xl font-medium"
            style={{ color: "var(--text-main)" }}
          >
            Your journey, in one place.
          </h2>
          <p className="text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
            A quiet, structured workspace to move from curiosity to clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {JOURNEY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                to={card.to}
                className="theme-card rounded-2xl p-6 flex flex-col justify-between gap-5 hover:-translate-y-0.5 transition-transform group"
              >
                <div className="space-y-3.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: "var(--accent-primary)" }}
                      strokeWidth={1.8}
                    />
                  </div>
                  <h3
                    className="font-serif-display text-lg font-medium"
                    style={{ color: "var(--text-main)" }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {card.description}
                  </p>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 text-xs font-semibold group-hover:gap-2 transition-all"
                  style={{ color: "var(--accent-primary)" }}
                >
                  Open
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
