import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Loader2,
  RefreshCw,
  Sparkles,
  Target,
} from "lucide-react";
import { ConstellationDivider } from "../components/CelestialArt";
import { SourceBadge } from "../components/SourceBadge";
import { useCaryora } from "../context/CaryoraContext";
import { DEMO_PROFILE } from "./OnboardingPage";

export const DiscoverPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const skillGapRef = useRef<HTMLElement | null>(null);
  const [showAllRoles, setShowAllRoles] = useState(false);

  const {
    profile,
    discovery,
    selectedCareer,
    skillGap,
    loadingDiscovery,
    loadingSkillGap,
    loadingRoadmap,
    saveProfileAndDiscover,
    refreshDiscovery,
    selectCareerAndAnalyze,
    generateRoadmapForCareer,
  } = useCaryora();

  useEffect(() => {
    if (location.hash === "#skill-gap" && skillGapRef.current) {
      skillGapRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash, skillGap]);

  if (!profile) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="theme-card rounded-2xl p-8 sm:p-10 text-center space-y-5">
          <div
            className="w-12 h-12 rounded-full mx-auto flex items-center justify-center border"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-color)",
            }}
          >
            <Compass
              className="w-5 h-5"
              style={{ color: "var(--accent-primary)" }}
            />
          </div>
          <h1
            className="font-serif-display text-3xl font-medium"
            style={{ color: "var(--text-main)" }}
          >
            Explore your possibilities.
          </h1>
          <p
            className="text-sm sm:text-base max-w-md mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Tell Caryora a little about your skills, academic background, and
            interests to unlock personalized career matches and skill insights.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/onboarding"
              className="theme-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "var(--btn-text-on-accent)",
              }}
            >
              Start onboarding
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => saveProfileAndDiscover(DEMO_PROFILE)}
              disabled={loadingDiscovery}
              className="theme-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border cursor-pointer"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-main)",
              }}
            >
              {loadingDiscovery ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles
                  className="w-4 h-4"
                  style={{ color: "var(--planet-beige)" }}
                />
              )}
              Try Demo Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  const recommendations = discovery?.recommendations ?? [];
  const otherRoles =
    discovery?.allCareers.filter(
      (c) => !recommendations.some((r) => r.title === c.title)
    ) ?? [];

  const handleExploreCareer = async (title: string) => {
    await selectCareerAndAnalyze(title);
    skillGapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleGenerateRoadmap = async () => {
    await generateRoadmapForCareer(selectedCareer || recommendations[0]?.title);
    navigate("/roadmap");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-12">
      {/* Compact Profile Summary Strip */}
      <div
        className="rounded-2xl border px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 theme-surface"
        style={{
          backgroundColor: "var(--bg-secondary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="space-y-1">
          <p className="text-sm font-medium" style={{ color: "var(--text-main)" }}>
            {profile.name} · {profile.education} ({profile.specialisation})
          </p>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            {profile.experienceLevel} · {profile.hoursPerWeek} hrs/week ·{" "}
            {profile.targetTimelineWeeks}-week horizon ·{" "}
            {profile.skills.length > 0
              ? `Skills: ${profile.skills.join(", ")}`
              : "Starting from scratch"}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/onboarding"
            className="px-3.5 py-1.5 rounded-full text-xs font-medium border hover:opacity-85"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
              color: "var(--text-main)",
            }}
          >
            Edit profile
          </Link>
          <button
            type="button"
            onClick={refreshDiscovery}
            disabled={loadingDiscovery}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer disabled:opacity-60"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
              color: "var(--text-main)",
            }}
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loadingDiscovery ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* SECTION 1: CAREER DISCOVERY */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent-primary)" }}
            >
              CAREER DISCOVERY
            </p>
            <h1
              className="font-serif-display text-3xl sm:text-4xl font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Explore your possibilities.
            </h1>
            <p className="text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
              Three focused technology paths aligned with your skills and
              interests. Select one to inspect your skill gaps.
            </p>
          </div>
          <SourceBadge meta={discovery?.meta} />
        </div>

        {loadingDiscovery ? (
          <div className="theme-card rounded-2xl p-10 flex flex-col items-center justify-center gap-3">
            <Loader2
              className="w-6 h-6 animate-spin"
              style={{ color: "var(--accent-primary)" }}
            />
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Mapping the strongest career constellations for your profile...
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recommendations.map((career) => {
                const isSelected = selectedCareer === career.title;
                return (
                  <article
                    key={career.id}
                    className="theme-card rounded-2xl p-6 flex flex-col justify-between gap-5"
                    style={{
                      borderColor: isSelected
                        ? "var(--accent-primary)"
                        : "var(--border-color)",
                    }}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <h2
                          className="font-serif-display text-xl font-medium"
                          style={{ color: "var(--text-main)" }}
                        >
                          {career.title}
                        </h2>
                        <span
                          className="text-xs font-semibold px-2.5 py-0.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: "var(--accent-primary-soft)",
                            color: "var(--accent-primary)",
                          }}
                        >
                          {career.matchScore}% fit
                        </span>
                      </div>

                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {career.shortExplanation}
                      </p>

                      <div className="space-y-1.5">
                        <p
                          className="text-xs font-semibold uppercase tracking-wider"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          Required skills
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {career.requiredSkills.slice(0, 6).map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-md text-xs border"
                              style={{
                                backgroundColor: "var(--bg-secondary)",
                                borderColor: "var(--border-color)",
                                color: "var(--text-main)",
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className="rounded-xl p-3 text-xs leading-relaxed border"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          borderColor: "var(--border-color)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        <span
                          className="font-semibold"
                          style={{ color: "var(--text-main)" }}
                        >
                          Why it fits:{" "}
                        </span>
                        {career.matchReason}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleExploreCareer(career.title)}
                      className="theme-btn w-full py-2.5 px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                      style={{
                        backgroundColor: isSelected
                          ? "var(--accent-primary)"
                          : "var(--bg-secondary)",
                        color: isSelected
                          ? "var(--btn-text-on-accent)"
                          : "var(--text-main)",
                        border: isSelected
                          ? "1px solid transparent"
                          : "1px solid var(--border-color)",
                      }}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Selected
                        </>
                      ) : (
                        <>
                          Explore
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>

            {otherRoles.length > 0 && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowAllRoles((s) => !s)}
                  className="text-xs font-medium underline underline-offset-4 cursor-pointer"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {showAllRoles
                    ? "Hide additional roles"
                    : `Want to compare more? View ${otherRoles.length} other tech roles`}
                </button>

                {showAllRoles && (
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {otherRoles.map((role) => {
                      const active = selectedCareer === role.title;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => handleExploreCareer(role.title)}
                          className="px-3.5 py-2 rounded-xl border text-xs font-medium cursor-pointer"
                          style={{
                            backgroundColor: active
                              ? "var(--accent-primary)"
                              : "var(--bg-card)",
                            borderColor: active
                              ? "var(--accent-primary)"
                              : "var(--border-color)",
                            color: active
                              ? "var(--btn-text-on-accent)"
                              : "var(--text-main)",
                          }}
                        >
                          {role.title}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </section>

      <ConstellationDivider />

      {/* SECTION 2: SKILL GAP ANALYSIS */}
      <section
        id="skill-gap"
        ref={skillGapRef}
        className="space-y-6 scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent-primary)" }}
            >
              SKILL GAP ANALYSIS
            </p>
            <h2
              className="font-serif-display text-2xl sm:text-3xl font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Your current skills and your next destination.
            </h2>
          </div>
          <SourceBadge meta={skillGap?.meta} />
        </div>

        {loadingSkillGap ? (
          <div className="theme-card rounded-2xl p-10 flex flex-col items-center justify-center gap-3">
            <Loader2
              className="w-6 h-6 animate-spin"
              style={{ color: "var(--accent-primary)" }}
            />
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Comparing your current skills against{" "}
              {selectedCareer || "your target role"}...
            </p>
          </div>
        ) : skillGap ? (
          <div className="theme-card rounded-2xl p-6 sm:p-8 space-y-7">
            {/* Target Career + Readiness Progress Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b" style={{ borderColor: "var(--border-color)" }}>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
                  <Target className="w-3.5 h-3.5" style={{ color: "var(--planet-beige)" }} />
                  Target Career
                </div>
                <h3
                  className="font-serif-display text-2xl font-medium"
                  style={{ color: "var(--text-main)" }}
                >
                  {skillGap.analysis.careerTitle}
                </h3>
              </div>

              <div className="w-full md:w-72 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span style={{ color: "var(--text-secondary)" }}>
                    Current readiness
                  </span>
                  <span style={{ color: "var(--text-main)" }}>
                    {skillGap.analysis.readinessPercent}%
                  </span>
                </div>
                <div
                  className="h-2.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: "var(--bg-secondary)" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${skillGap.analysis.readinessPercent}%`,
                      backgroundColor: "var(--accent-primary)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* 3 Skill Buckets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div
                className="rounded-xl p-5 border space-y-3"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>
                    Skills you already have
                  </h4>
                  <span className="text-xs font-medium" style={{ color: "var(--accent-primary)" }}>
                    {skillGap.analysis.skillsYouHave.length}
                  </span>
                </div>
                {skillGap.analysis.skillsYouHave.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {skillGap.analysis.skillsYouHave.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs border"
                        style={{
                          backgroundColor: "var(--bg-card)",
                          borderColor: "var(--accent-primary)",
                          color: "var(--text-main)",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    No direct overlap yet — your roadmap will build these cleanly from
                    the ground up.
                  </p>
                )}
              </div>

              <div
                className="rounded-xl p-5 border space-y-3"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>
                    Skills you need to improve
                  </h4>
                  <span className="text-xs font-medium" style={{ color: "var(--accent-secondary)" }}>
                    {skillGap.analysis.skillsToImprove.length}
                  </span>
                </div>
                {skillGap.analysis.skillsToImprove.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {skillGap.analysis.skillsToImprove.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs border"
                        style={{
                          backgroundColor: "var(--bg-card)",
                          borderColor: "var(--accent-secondary)",
                          color: "var(--text-main)",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    Focus directly on the core new skills in the next column.
                  </p>
                )}
              </div>

              <div
                className="rounded-xl p-5 border space-y-3"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>
                    Skills you should learn next
                  </h4>
                  <span className="text-xs font-medium" style={{ color: "var(--planet-beige)" }}>
                    {skillGap.analysis.skillsToLearnNext.length}
                  </span>
                </div>
                {skillGap.analysis.skillsToLearnNext.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {skillGap.analysis.skillsToLearnNext.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md text-xs border"
                        style={{
                          backgroundColor: "var(--bg-card)",
                          borderColor: "var(--planet-beige)",
                          color: "var(--text-main)",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    You already cover the core checklist — focus on portfolio projects!
                  </p>
                )}
              </div>
            </div>

            {/* Why missing skills matter + Next steps */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-2">
                <h4 className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>
                  Why these missing skills matter
                </h4>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {skillGap.analysis.importanceExplanation}
                </p>
              </div>

              {skillGap.analysis.recommendedNextSteps.length > 0 && (
                <div className="lg:col-span-5 space-y-2">
                  <h4 className="text-sm font-semibold" style={{ color: "var(--text-main)" }}>
                    Recommended next steps
                  </h4>
                  <ul className="space-y-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                    {skillGap.analysis.recommendedNextSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: "var(--accent-primary)" }}
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* CTA to Roadmap */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleGenerateRoadmap}
                disabled={loadingRoadmap}
                className="theme-btn inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
                style={{
                  backgroundColor: "var(--accent-primary)",
                  color: "var(--btn-text-on-accent)",
                }}
              >
                {loadingRoadmap ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Charting your roadmap...
                  </>
                ) : (
                  <>
                    Generate my {skillGap.analysis.careerTitle} roadmap
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
};
