import type {
  DiscoveryResult,
  RoadmapResult,
  SkillGapResult,
  StudentProfile,
} from "../types/caryora";
import {
  offlineDiscover,
  offlineRoadmap,
  offlineSkillGap,
} from "./offlineFallback";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errPayload = await response.json().catch(() => ({}));
    throw new Error(errPayload.error || `Request failed (${response.status})`);
  }

  return response.json() as Promise<T>;
}

export async function fetchCareerDiscovery(
  profile: StudentProfile
): Promise<DiscoveryResult> {
  try {
    return await postJson<DiscoveryResult>("/api/discover", { profile });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Server unreachable";
    return offlineDiscover(
      profile,
      `Backend API unreachable (${msg}). Showing offline rule-based recommendations.`
    );
  }
}

export async function fetchSkillGap(
  profile: StudentProfile,
  careerTitle: string
): Promise<SkillGapResult> {
  try {
    return await postJson<SkillGapResult>("/api/skill-gap", {
      profile,
      careerTitle,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Server unreachable";
    return offlineSkillGap(
      profile,
      careerTitle,
      `Backend API unreachable (${msg}). Showing offline rule-based skill gap analysis.`
    );
  }
}

export async function fetchRoadmap(
  profile: StudentProfile,
  careerTitle: string
): Promise<RoadmapResult> {
  try {
    return await postJson<RoadmapResult>("/api/roadmap", {
      profile,
      careerTitle,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Server unreachable";
    return offlineRoadmap(
      profile,
      careerTitle,
      `Backend API unreachable (${msg}). Showing offline rule-based roadmap.`
    );
  }
}
