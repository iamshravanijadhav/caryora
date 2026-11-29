import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { CaryoraLogo } from "./CelestialArt";
import { ConfirmModal } from "./ConfirmModal";
import { useCaryora } from "../context/CaryoraContext";

export const Footer: React.FC = () => {
  const { profile, roadmap, resetAllData } = useCaryora();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const hasSavedData = Boolean(profile || roadmap);

  return (
    <footer
      className="relative z-10 border-t mt-16 theme-surface"
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <CaryoraLogo showTagline />

        <div className="flex flex-wrap items-center gap-5 text-sm">
          <Link
            to="/"
            className="hover:underline"
            style={{ color: "var(--text-secondary)" }}
          >
            Home
          </Link>
          <Link
            to="/onboarding"
            className="hover:underline"
            style={{ color: "var(--text-secondary)" }}
          >
            Onboarding
          </Link>
          <Link
            to="/discover"
            className="hover:underline"
            style={{ color: "var(--text-secondary)" }}
          >
            Discover
          </Link>
          <Link
            to="/roadmap"
            className="hover:underline"
            style={{ color: "var(--text-secondary)" }}
          >
            My Roadmap
          </Link>
          <Link
            to="/progress"
            className="hover:underline"
            style={{ color: "var(--text-secondary)" }}
          >
            My Progress
          </Link>

          {hasSavedData && (
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md border cursor-pointer hover:opacity-85"
              style={{
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
                backgroundColor: "var(--bg-card)",
              }}
            >
              <RotateCcw className="w-3 h-3" />
              Reset progress
            </button>
          )}
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Reset your Caryora journey?"
        message="This will clear your saved student profile, career discovery results, learning roadmap, and completed tasks from this browser. Your theme preference will be kept."
        confirmLabel="Yes, reset everything"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          resetAllData();
          setConfirmOpen(false);
        }}
      />
    </footer>
  );
};
