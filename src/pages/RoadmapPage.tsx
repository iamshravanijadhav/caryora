import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  ExternalLink,
  Loader2,
  Map,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { SourceBadge } from "../components/SourceBadge";
import { useCaryora } from "../context/CaryoraContext";
import { DEMO_PROFILE } from "./OnboardingPage";

export const RoadmapPage: React.FC = () => {
  const {
    profile,
    selectedCareer,
    roadmap,
    loadingRoadmap,
    loadingDiscovery,
    progressStats,
    saveProfileAndDiscover,
    generateRoadmapForCareer,
    toggleTaskCompletion,
  } = useCaryora();

  useEffect(() => {
    if (profile && !roadmap && !loadingRoadmap) {
      void generateRoadmapForCareer(selectedCareer || undefined);
    }
  }, [profile, roadmap, loadingRoadmap, selectedCareer, generateRoadmapForCareer]);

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
            <Map className="w-5 h-5" style={{ color: "var(--accent-primary)" }} />
          </div>
          <h1
            className="font-serif-display text-3xl font-medium"
            style={{ color: "var(--text-main)" }}
          >
            Your journey, one milestone at a time.
          </h1>
          <p
            className="text-sm sm:text-base max-w-md mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Complete onboarding first so Caryora can craft a weekly roadmap
            around your existing skills, hours per week, and career goal.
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
              onClick={async () => {
                await saveProfileAndDiscover(DEMO_PROFILE);
                await generateRoadmapForCareer("AI/ML Engineer");
              }}
              disabled={loadingDiscovery || loadingRoadmap}
              className="theme-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border cursor-pointer"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-main)",
              }}
            >
              {loadingDiscovery || loadingRoadmap ? (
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

  const activeRoadmap = roadmap?.roadmap;
  const careerMismatch =
    Boolean(selectedCareer) &&
    Boolean(activeRoadmap) &&
    activeRoadmap?.careerTitle !== selectedCareer;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-primary)" }}
          >
            PERSONALIZED LEARNING ROADMAP
          </p>
          <h1
            className="font-serif-display text-3xl sm:text-4xl font-medium"
            style={{ color: "var(--text-main)" }}
          >
            Your journey, one milestone at a time.
          </h1>
          {activeRoadmap && (
            <p className="text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
              {activeRoadmap.summary}
            </p>
          )}
        </div>

        <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
          <SourceBadge meta={roadmap?.meta} />
          <button
            type="button"
            onClick={() => generateRoadmapForCareer(selectedCareer || undefined)}
            disabled={loadingRoadmap}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer disabled:opacity-60"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
              color: "var(--text-main)",
            }}
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loadingRoadmap ? "animate-spin" : ""}`}
            />
            Regenerate roadmap
          </button>
        </div>
      </div>

      {/* Career mismatch notice if user explored a new career in Discover */}
      {careerMismatch && (
        <div
          className="rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          style={{
            backgroundColor: "var(--planet-beige-soft)",
            borderColor: "var(--planet-beige)",
          }}
        >
          <p className="text-sm" style={{ color: "var(--text-main)" }}>
            You recently selected <strong>{selectedCareer}</strong> in Career
            Discovery, while this roadmap is for{" "}
            <strong>{activeRoadmap?.careerTitle}</strong>.
          </p>
          <button
            type="button"
            onClick={() => generateRoadmapForCareer(selectedCareer!)}
            disabled={loadingRoadmap}
            className="px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer shrink-0"
            style={{
              backgroundColor: "var(--accent-primary)",
              color: "var(--btn-text-on-accent)",
            }}
          >
            Switch roadmap to {selectedCareer}
          </button>
        </div>
      )}

      {loadingRoadmap ? (
        <div className="theme-card rounded-2xl p-12 flex flex-col items-center justify-center gap-3">
          <Loader2
            className="w-6 h-6 animate-spin"
            style={{ color: "var(--accent-primary)" }}
          />
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Organizing your weekly milestones and learning resources...
          </p>
        </div>
      ) : activeRoadmap ? (
        <>
          {/* Summary & Progress Strip */}
          <div className="theme-card rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Target path
                </p>
                <p
                  className="font-serif-display text-xl font-medium"
                  style={{ color: "var(--text-main)" }}
                >
                  {activeRoadmap.careerTitle} · {activeRoadmap.timelineWeeks}{" "}
                  weeks ({activeRoadmap.hoursPerWeek} hrs/week)
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p
                  className="text-2xl font-serif-display font-medium"
                  style={{ color: "var(--text-main)" }}
                >
                  {progressStats.overallPercent}%
                </p>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {progressStats.completedTasks} of {progressStats.totalTasks}{" "}
                  tasks completed
                </p>
              </div>
            </div>

            <div
              className="h-2.5 w-full rounded-full overflow-hidden"
              style={{ backgroundColor: "var(--bg-secondary)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${progressStats.overallPercent}%`,
                  backgroundColor: "var(--accent-primary)",
                }}
              />
            </div>

            <div
              className="rounded-xl px-4 py-3 text-xs sm:text-sm border flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <span>
                <strong style={{ color: "var(--text-main)" }}>Next step: </strong>
                {progressStats.nextPendingTaskTitle
                  ? `${progressStats.nextActiveMilestone?.weekRange}: ${progressStats.nextPendingTaskTitle}`
                  : activeRoadmap.nextStepRecommendation}
              </span>
              <Link
                to="/progress"
                className="text-xs font-semibold shrink-0 hover:underline"
                style={{ color: "var(--accent-primary)" }}
              >
                View progress tracker →
              </Link>
            </div>
          </div>

          {/* Weekly Milestones */}
          <div className="space-y-5">
            {activeRoadmap.milestones.map((milestone, idx) => {
              const mDone = milestone.tasks.filter((t) => t.completed).length;
              const mTotal = milestone.tasks.length;
              const isMilestoneComplete = mTotal > 0 && mDone === mTotal;

              return (
                <article
                  key={milestone.id}
                  className="theme-card rounded-2xl p-6 sm:p-7 space-y-5"
                  style={{
                    borderColor: isMilestoneComplete
                      ? "var(--accent-primary)"
                      : "var(--border-color)",
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: isMilestoneComplete
                              ? "var(--accent-primary)"
                              : "var(--accent-primary-soft)",
                            color: isMilestoneComplete
                              ? "var(--btn-text-on-accent)"
                              : "var(--accent-primary)",
                          }}
                        >
                          {milestone.weekRange}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          {milestone.estimatedHours}
                        </span>
                      </div>

                      <h2
                        className="font-serif-display text-xl sm:text-2xl font-medium"
                        style={{ color: "var(--text-main)" }}
                      >
                        {idx + 1}. {milestone.topic}
                      </h2>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {milestone.description}
                      </p>
                    </div>

                    <div className="shrink-0 text-xs font-medium px-3 py-1 rounded-full border w-fit"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-color)",
                        color: isMilestoneComplete
                          ? "var(--accent-primary)"
                          : "var(--text-secondary)",
                      }}
                    >
                      {isMilestoneComplete
                        ? "Milestone complete"
                        : `${mDone}/${mTotal} tasks`}
                    </div>
                  </div>

                  {/* Task Checkboxes */}
                  <div className="space-y-2">
                    <p
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Learning tasks
                    </p>
                    <ul className="space-y-2">
                      {milestone.tasks.map((task) => (
                        <li key={task.id}>
                          <label
                            className="flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors"
                            style={{
                              backgroundColor: task.completed
                                ? "var(--accent-primary-soft)"
                                : "var(--bg-secondary)",
                              borderColor: task.completed
                                ? "var(--accent-primary)"
                                : "var(--border-color)",
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={task.completed}
                              onChange={() =>
                                toggleTaskCompletion(milestone.id, task.id)
                              }
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className="mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors"
                              style={{
                                backgroundColor: task.completed
                                  ? "var(--accent-primary)"
                                  : "var(--bg-card)",
                                borderColor: task.completed
                                  ? "var(--accent-primary)"
                                  : "var(--border-color)",
                                color: "var(--btn-text-on-accent)",
                              }}
                            >
                              {task.completed && (
                                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                              )}
                            </span>
                            <span
                              className={`text-sm leading-snug ${
                                task.completed ? "line-through opacity-75" : ""
                              }`}
                              style={{ color: "var(--text-main)" }}
                            >
                              {task.title}
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Resources */}
                  {milestone.resources.length > 0 && (
                    <div className="pt-1 space-y-2">
                      <p
                        className="text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Learning resources
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {milestone.resources.map((res) => (
                          <a
                            key={res.url + res.title}
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium hover:opacity-85"
                            style={{
                              backgroundColor: "var(--bg-secondary)",
                              borderColor: "var(--border-color)",
                              color: "var(--text-main)",
                            }}
                          >
                            <span>{res.title}</span>
                            <span
                              className="text-[10px] px-1.5 py-0.5 rounded"
                              style={{
                                backgroundColor: "var(--bg-card)",
                                color: "var(--text-secondary)",
                              }}
                            >
                              {res.type}
                            </span>
                            <ExternalLink className="w-3 h-3 opacity-70" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </>
      ) : null}
    </div>
  );
};
