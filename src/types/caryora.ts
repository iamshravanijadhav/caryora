export type ThemeMode = "dark" | "light";

export type ExperienceLevel = "Beginner" | "Intermediate" | "Advanced";

export interface StudentProfile {
  name: string;
  education: string;
  specialisation: string;
  academicYear: string;
  skills: string[];
  interests: string[];
  experienceLevel: ExperienceLevel;
  desiredRole: string;
  hoursPerWeek: number;
  targetTimelineWeeks: number;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  shortExplanation: string;
  requiredSkills: string[];
  matchReason: string;
  matchScore: number;
}

export interface SkillGapAnalysis {
  careerTitle: string;
  readinessPercent: number;
  skillsYouHave: string[];
  skillsToImprove: string[];
  skillsToLearnNext: string[];
  importanceExplanation: string;
  recommendedNextSteps: string[];
}

export interface RoadmapResource {
  title: string;
  url: string;
  type: "Docs" | "Course" | "Practice" | "Guide";
}

export interface RoadmapTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface RoadmapMilestone {
  id: string;
  weekRange: string;
  topic: string;
  description: string;
  estimatedHours: string;
  skillsCovered: string[];
  tasks: RoadmapTask[];
  resources: RoadmapResource[];
}

export interface LearningRoadmap {
  careerTitle: string;
  timelineWeeks: number;
  hoursPerWeek: number;
  summary: string;
  nextStepRecommendation: string;
  milestones: RoadmapMilestone[];
}

export interface AIResponseMeta {
  source: "ai" | "fallback";
  model?: string;
  reason?: string;
}

export interface DiscoveryResult {
  recommendations: CareerRecommendation[];
  allCareers: CareerRecommendation[];
  meta: AIResponseMeta;
}

export interface SkillGapResult {
  analysis: SkillGapAnalysis;
  meta: AIResponseMeta;
}

export interface RoadmapResult {
  roadmap: LearningRoadmap;
  meta: AIResponseMeta;
}
