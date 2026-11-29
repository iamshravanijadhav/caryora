import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  DiscoveryResult,
  RoadmapMilestone,
  RoadmapResult,
  SkillGapResult,
  StudentProfile,
  ThemeMode,
} from "../types/caryora";
import {
  fetchCareerDiscovery,
  fetchRoadmap,
  fetchSkillGap,
} from "../services/api";

const THEME_STORAGE_KEY = "caryora_theme";
const STATE_STORAGE_KEY = "caryora_state_v1";

interface PersistedState {
  profile: StudentProfile | null;
  discovery: DiscoveryResult | null;
  selectedCareer: string | null;
  skillGap: SkillGapResult | null;
  roadmap: RoadmapResult | null;
}

const EMPTY_STATE: PersistedState = {
  profile: null,
  discovery: null,
  selectedCareer: null,
  skillGap: null,
  roadmap: null,
};

export interface ProgressStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overallPercent: number;
  completedMilestones: number;
  totalMilestones: number;
  skillsDeveloped: string[];
  nextActiveMilestone: RoadmapMilestone | null;
  nextPendingTaskTitle: string | null;
}

interface CaryoraContextValue extends PersistedState {
  theme: ThemeMode;
  toggleTheme: () => void;
  loadingDiscovery: boolean;
  loadingSkillGap: boolean;
  loadingRoadmap: boolean;
  errorMessage: string | null;
  clearError: () => void;
  progressStats: ProgressStats;
  saveProfileAndDiscover: (profile: StudentProfile) => Promise<void>;
  refreshDiscovery: () => Promise<void>;
  selectCareerAndAnalyze: (careerTitle: string) => Promise<void>;
  generateRoadmapForCareer: (careerTitle?: string) => Promise<void>;
  toggleTaskCompletion: (milestoneId: string, taskId: string) => void;
  resetAllData: () => void;
}

const CaryoraContext = createContext<CaryoraContextValue | undefined>(undefined);

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage access issues
  }
  return "dark";
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STATE_STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      profile: parsed.profile ?? null,
      discovery: parsed.discovery ?? null,
      selectedCareer: parsed.selectedCareer ?? null,
      skillGap: parsed.skillGap ?? null,
      roadmap: parsed.roadmap ?? null,
    };
  } catch {
    return EMPTY_STATE;
  }
}

export const CaryoraProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [loadingDiscovery, setLoadingDiscovery] = useState(false);
  const [loadingSkillGap, setLoadingSkillGap] = useState(false);
  const [loadingRoadmap, setLoadingRoadmap] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const clearError = useCallback(() => setErrorMessage(null), []);

  const selectCareerAndAnalyze = useCallback(
    async (careerTitle: string, profileOverride?: StudentProfile) => {
      const activeProfile = profileOverride ?? state.profile;
      if (!activeProfile) return;

      setLoadingSkillGap(true);
      setErrorMessage(null);
      setState((prev) => ({ ...prev, selectedCareer: careerTitle }));

      try {
        const gapResult = await fetchSkillGap(activeProfile, careerTitle);
        setState((prev) => ({
          ...prev,
          selectedCareer: gapResult.analysis.careerTitle,
          skillGap: gapResult,
        }));
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Could not load skill gap analysis."
        );
      } finally {
        setLoadingSkillGap(false);
      }
    },
    [state.profile]
  );

  const saveProfileAndDiscover = useCallback(
    async (profile: StudentProfile) => {
      setLoadingDiscovery(true);
      setErrorMessage(null);
      setState((prev) => ({
        ...prev,
        profile,
      }));

      try {
        const discoveryResult = await fetchCareerDiscovery(profile);
        const topCareer =
          discoveryResult.recommendations[0]?.title || "AI/ML Engineer";

        setState((prev) => ({
          ...prev,
          profile,
          discovery: discoveryResult,
          selectedCareer: topCareer,
          roadmap:
            prev.roadmap && prev.roadmap.roadmap.careerTitle === topCareer
              ? prev.roadmap
              : null,
        }));

        await selectCareerAndAnalyze(topCareer, profile);
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Unable to generate career discovery."
        );
      } finally {
        setLoadingDiscovery(false);
      }
    },
    [selectCareerAndAnalyze]
  );

  const refreshDiscovery = useCallback(async () => {
    if (!state.profile) return;
    await saveProfileAndDiscover(state.profile);
  }, [state.profile, saveProfileAndDiscover]);

  const generateRoadmapForCareer = useCallback(
    async (careerOverride?: string) => {
      if (!state.profile) return;
      const targetCareer =
        careerOverride ||
        state.selectedCareer ||
        state.discovery?.recommendations[0]?.title ||
        "AI/ML Engineer";

      setLoadingRoadmap(true);
      setErrorMessage(null);

      try {
        const roadmapResult = await fetchRoadmap(state.profile, targetCareer);
        setState((prev) => ({
          ...prev,
          selectedCareer: roadmapResult.roadmap.careerTitle,
          roadmap: roadmapResult,
        }));
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Unable to generate roadmap."
        );
      } finally {
        setLoadingRoadmap(false);
      }
    },
    [state.profile, state.selectedCareer, state.discovery]
  );

  const toggleTaskCompletion = useCallback(
    (milestoneId: string, taskId: string) => {
      setState((prev) => {
        if (!prev.roadmap) return prev;
        const updatedMilestones = prev.roadmap.roadmap.milestones.map((m) => {
          if (m.id !== milestoneId) return m;
          return {
            ...m,
            tasks: m.tasks.map((t) =>
              t.id === taskId ? { ...t, completed: !t.completed } : t
            ),
          };
        });

        return {
          ...prev,
          roadmap: {
            ...prev.roadmap,
            roadmap: {
              ...prev.roadmap.roadmap,
              milestones: updatedMilestones,
            },
          },
        };
      });
    },
    []
  );

  const resetAllData = useCallback(() => {
    setState(EMPTY_STATE);
    setErrorMessage(null);
    try {
      localStorage.removeItem(STATE_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const progressStats = useMemo<ProgressStats>(() => {
    const milestones = state.roadmap?.roadmap.milestones ?? [];
    let totalTasks = 0;
    let completedTasks = 0;
    let completedMilestones = 0;
    let nextActiveMilestone: RoadmapMilestone | null = null;
    let nextPendingTaskTitle: string | null = null;

    const developedSet = new Set<string>(state.profile?.skills ?? []);

    for (const milestone of milestones) {
      const mTotal = milestone.tasks.length;
      const mDone = milestone.tasks.filter((t) => t.completed).length;
      totalTasks += mTotal;
      completedTasks += mDone;

      if (mTotal > 0 && mDone === mTotal) {
        completedMilestones += 1;
        milestone.skillsCovered.forEach((s) => developedSet.add(s));
      } else if (!nextActiveMilestone) {
        nextActiveMilestone = milestone;
        const pending = milestone.tasks.find((t) => !t.completed);
        nextPendingTaskTitle = pending ? pending.title : null;
      }
    }

    const overallPercent =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return {
      totalTasks,
      completedTasks,
      pendingTasks: Math.max(0, totalTasks - completedTasks),
      overallPercent,
      completedMilestones,
      totalMilestones: milestones.length,
      skillsDeveloped: Array.from(developedSet),
      nextActiveMilestone,
      nextPendingTaskTitle,
    };
  }, [state.roadmap, state.profile]);

  const value: CaryoraContextValue = {
    ...state,
    theme,
    toggleTheme,
    loadingDiscovery,
    loadingSkillGap,
    loadingRoadmap,
    errorMessage,
    clearError,
    progressStats,
    saveProfileAndDiscover,
    refreshDiscovery,
    selectCareerAndAnalyze,
    generateRoadmapForCareer,
    toggleTaskCompletion,
    resetAllData,
  };

  return (
    <CaryoraContext.Provider value={value}>{children}</CaryoraContext.Provider>
  );
};

export function useCaryora(): CaryoraContextValue {
  const ctx = useContext(CaryoraContext);
  if (!ctx) {
    throw new Error("useCaryora must be used inside CaryoraProvider");
  }
  return ctx;
}
