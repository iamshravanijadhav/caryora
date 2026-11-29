import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Compass,
  RotateCcw,
} from "lucide-react";
import { ConfirmModal } from "../components/ConfirmModal";
import { useCaryora } from "../context/CaryoraContext";

export const ProgressPage: React.FC = () => {
  const { profile, roadmap, progressStats, resetAllData } = useCaryora();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!profile || !roadmap) {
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
            Your journey so far.
          </h1>
          <p
            className="text-sm sm:text-base max-w-md mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Once you create a profile and generate a learning roadmap, your
            milestones, completed tasks, and developed skills will appear here.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to={profile ? "/roadmap" : "/onboarding"}
              className="theme-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "var(--btn-text-on-accent)",
              }}
            >
              {profile ? "Open my roadmap" : "Start onboarding"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const statItems = [
    {
      label: "Overall Learning Progress",
      value: `${progressStats.overallPercent}%`,
      sub: `${progressStats.completedTasks} of ${progressStats.totalTasks} tasks done`,
    },
    {
      label: "Completed Milestones",
      value: `${progressStats.completedMilestones} / ${progressStats.totalMilestones}`,
      sub: "Weekly chapters finished",
    },
    {
      label: "Pending Tasks",
      value: String(progressStats.pendingTasks),
      sub: "Remaining steps in roadmap",
    },
    {
      label: "Skills Developed",
      value: String(progressStats.skillsDeveloped.length),
      sub: "Existing & unlocked skills",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-primary)" }}
          >
            PROGRESS TRACKER
          </p>
          <h1
            className="font-serif-display text-3xl sm:text-4xl font-medium"
            style={{ color: "var(--text-main)" }}
          >
            Your journey so far.
          </h1>
          <p className="text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
            Tracking your {roadmap.roadmap.careerTitle} path, {profile.name}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border cursor-pointer self-start sm:self-auto"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset progress
        </button>
      </div>

      {/* Overall Progress Bar Card */}
      <div className="theme-card rounded-2xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-medium" style={{ color: "var(--text-main)" }}>
            Overall completion toward {roadmap.roadmap.careerTitle}
          </span>
          <span
            className="font-serif-display text-2xl font-medium"
            style={{ color: "var(--accent-primary)" }}
          >
            {progressStats.overallPercent}%
          </span>
        </div>
        <div
          className="h-3 w-full rounded-full overflow-hidden"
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
        {progressStats.nextPendingTaskTitle ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs sm:text-sm">
            <span style={{ color: "var(--text-secondary)" }}>
              <strong style={{ color: "var(--text-main)" }}>Up next: </strong>
              {progressStats.nextActiveMilestone?.weekRange} —{" "}
              {progressStats.nextPendingTaskTitle}
            </span>
            <Link
              to="/roadmap"
              className="font-semibold inline-flex items-center gap-1 shrink-0 hover:underline"
              style={{ color: "var(--accent-primary)" }}
            >
              Continue learning
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <p className="text-sm" style={{ color: "var(--accent-primary)" }}>
            Every milestone in your current roadmap is complete.
          </p>
        )}
      </div>

      {/* Four Minimal Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((stat) => (
          <div key={stat.label} className="theme-card rounded-2xl p-5 space-y-1.5">
            <p className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
              {stat.label}
            </p>
            <p
              className="font-serif-display text-3xl font-medium"
              style={{ color: "var(--text-main)" }}
            >
              {stat.value}
            </p>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Milestone Breakdown & Skills Developed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 theme-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2
              className="font-serif-display text-xl font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Milestone checklist
            </h2>
            <Link
              to="/roadmap"
              className="text-xs font-semibold hover:underline"
              style={{ color: "var(--accent-primary)" }}
            >
              Update tasks →
            </Link>
          </div>

          <ul className="space-y-2.5">
            {roadmap.roadmap.milestones.map((m) => {
              const done = m.tasks.filter((t) => t.completed).length;
              const total = m.tasks.length;
              const complete = total > 0 && done === total;
              return (
                <li
                  key={m.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {complete ? (
                      <CheckCircle2
                        className="w-4 h-4 shrink-0"
                        style={{ color: "var(--accent-primary)" }}
                      />
                    ) : (
                      <Circle
                        className="w-4 h-4 shrink-0"
                        style={{ color: "var(--text-secondary)" }}
                      />
                    )}
                    <div className="min-w-0">
                      <p
                        className="text-sm font-medium truncate"
                        style={{ color: "var(--text-main)" }}
                      >
                        {m.weekRange}: {m.topic}
                      </p>
                    </div>
                  </div>
                  <span
                    className="text-xs shrink-0"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {done}/{total}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-5 theme-card rounded-2xl p-6 space-y-4">
          <h2
            className="font-serif-display text-xl font-medium"
            style={{ color: "var(--text-main)" }}
          >
            Skills developed
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Combines your starting skills with competencies unlocked by
            completing roadmap milestones.
          </p>

          {progressStats.skillsDeveloped.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {progressStats.skillsDeveloped.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border"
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
          ) : (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Complete your first milestone to unlock new skills here.
            </p>
          )}
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Reset all saved progress?"
        message="This removes your profile, discovery results, roadmap, and completed tasks from this browser."
        confirmLabel="Yes, reset"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          resetAllData();
          setConfirmOpen(false);
        }}
      />
    </div>
  );
};
