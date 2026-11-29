import {
  CAREER_CATALOG,
  generateFallbackRecommendations,
  generateFallbackRoadmap,
  generateFallbackSkillGap,
} from "./careerCatalog.js";

const DEFAULT_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

/**
 * Calls Google Gemini REST API expecting strict JSON output.
 * Throws if API key is missing, network fails, or response cannot be parsed as JSON.
 */
async function callGeminiJSON(prompt) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) {
    const err = new Error("GEMINI_API_KEY_MISSING");
    err.code = "GEMINI_API_KEY_MISSING";
    throw err;
  }

  const model = (process.env.GEMINI_MODEL || DEFAULT_MODEL).trim();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Gemini API HTTP ${response.status}: ${detail.slice(0, 200)}`);
  }

  const payload = await response.json();
  const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Empty response from Gemini API");
  }

  // Strip optional markdown fences if model emits them despite mimeType
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  return { parsed: JSON.parse(cleaned), model };
}

function validateRecommendations(data, fallbackAll) {
  if (!data || !Array.isArray(data.recommendations) || data.recommendations.length === 0) {
    return null;
  }

  const cleanRecs = data.recommendations
    .slice(0, 3)
    .map((item, idx) => {
      if (!item || typeof item.title !== "string" || !item.title.trim()) return null;
      const catalogMatch = CAREER_CATALOG.find(
        (c) => c.title.toLowerCase() === item.title.trim().toLowerCase()
      );
      return {
        id:
          catalogMatch?.id ||
          item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") ||
          `rec-${idx}`,
        title: item.title.trim(),
        shortExplanation:
          typeof item.shortExplanation === "string" && item.shortExplanation.trim()
            ? item.shortExplanation.trim()
            : catalogMatch?.shortExplanation || "Technology career matched to your profile.",
        requiredSkills: Array.isArray(item.requiredSkills) && item.requiredSkills.length > 0
          ? item.requiredSkills.map((s) => String(s).trim()).filter(Boolean).slice(0, 10)
          : catalogMatch?.requiredSkills || [],
        matchReason:
          typeof item.matchReason === "string" && item.matchReason.trim()
            ? item.matchReason.trim()
            : "Recommended based on your interests and current skills.",
        matchScore:
          typeof item.matchScore === "number" && item.matchScore >= 0 && item.matchScore <= 100
            ? Math.round(item.matchScore)
            : 84 - idx * 5,
      };
    })
    .filter(Boolean);

  if (cleanRecs.length === 0) return null;

  // Merge AI top 3 with remaining catalog roles so user can still browse all 7 options if desired
  const seen = new Set(cleanRecs.map((r) => r.title.toLowerCase()));
  const mergedAll = [
    ...cleanRecs,
    ...fallbackAll.filter((c) => !seen.has(c.title.toLowerCase())),
  ];

  return { recommendations: cleanRecs, allCareers: mergedAll };
}

function validateSkillGap(data, careerTitle) {
  if (
    !data ||
    !Array.isArray(data.skillsYouHave) ||
    !Array.isArray(data.skillsToImprove) ||
    !Array.isArray(data.skillsToLearnNext) ||
    typeof data.importanceExplanation !== "string"
  ) {
    return null;
  }

  return {
    careerTitle:
      typeof data.careerTitle === "string" && data.careerTitle.trim()
        ? data.careerTitle.trim()
        : careerTitle,
    readinessPercent:
      typeof data.readinessPercent === "number"
        ? Math.min(98, Math.max(5, Math.round(data.readinessPercent)))
        : 35,
    skillsYouHave: data.skillsYouHave.map((s) => String(s).trim()).filter(Boolean),
    skillsToImprove: data.skillsToImprove.map((s) => String(s).trim()).filter(Boolean),
    skillsToLearnNext: data.skillsToLearnNext.map((s) => String(s).trim()).filter(Boolean),
    importanceExplanation: data.importanceExplanation.trim(),
    recommendedNextSteps: Array.isArray(data.recommendedNextSteps)
      ? data.recommendedNextSteps.map((s) => String(s).trim()).filter(Boolean).slice(0, 4)
      : [],
  };
}

function validateRoadmap(data, profile, careerTitle) {
  if (!data || !Array.isArray(data.milestones) || data.milestones.length === 0) {
    return null;
  }

  const slug = careerTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const cleanMilestones = data.milestones
    .map((m, idx) => {
      if (!m || typeof m.topic !== "string" || !Array.isArray(m.tasks) || m.tasks.length === 0) {
        return null;
      }
      return {
        id: `${slug}-ai-m-${idx + 1}`,
        weekRange:
          typeof m.weekRange === "string" && m.weekRange.trim()
            ? m.weekRange.trim()
            : `Week ${idx * 2 + 1}–${idx * 2 + 2}`,
        topic: m.topic.trim(),
        description:
          typeof m.description === "string" && m.description.trim()
            ? m.description.trim()
            : "Focused milestone tailored to your target career.",
        estimatedHours:
          typeof m.estimatedHours === "string" && m.estimatedHours.trim()
            ? m.estimatedHours.trim()
            : `${(profile.hoursPerWeek || 10) * 2} hours`,
        skillsCovered: Array.isArray(m.skillsCovered)
          ? m.skillsCovered.map((s) => String(s).trim()).filter(Boolean).slice(0, 5)
          : [],
        tasks: m.tasks
          .map((t, tIdx) => {
            const title = typeof t === "string" ? t : t?.title;
            if (!title || !String(title).trim()) return null;
            return {
              id: `${slug}-ai-m-${idx + 1}-t-${tIdx + 1}`,
              title: String(title).trim(),
              completed: false,
            };
          })
          .filter(Boolean),
        resources: Array.isArray(m.resources)
          ? m.resources
              .map((r) => {
                if (!r || !r.title || !r.url) return null;
                const url = String(r.url).trim();
                if (!url.startsWith("https://") && !url.startsWith("http://")) return null;
                const validTypes = ["Docs", "Course", "Practice", "Guide"];
                return {
                  title: String(r.title).trim(),
                  url,
                  type: validTypes.includes(r.type) ? r.type : "Guide",
                };
              })
              .filter(Boolean)
              .slice(0, 3)
          : [],
      };
    })
    .filter((m) => m && m.tasks.length > 0);

  if (cleanMilestones.length === 0) return null;

  return {
    careerTitle:
      typeof data.careerTitle === "string" && data.careerTitle.trim()
        ? data.careerTitle.trim()
        : careerTitle,
    timelineWeeks: Number(profile.targetTimelineWeeks) || 12,
    hoursPerWeek: Number(profile.hoursPerWeek) || 10,
    summary:
      typeof data.summary === "string" && data.summary.trim()
        ? data.summary.trim()
        : `Personalized ${profile.targetTimelineWeeks}-week roadmap for ${careerTitle}.`,
    nextStepRecommendation:
      typeof data.nextStepRecommendation === "string" && data.nextStepRecommendation.trim()
        ? data.nextStepRecommendation.trim()
        : `Start with ${cleanMilestones[0].weekRange}: ${cleanMilestones[0].topic}.`,
    milestones: cleanMilestones,
  };
}

export async function getCareerDiscovery(profile) {
  const fallback = generateFallbackRecommendations(profile);
  const catalogTitles = CAREER_CATALOG.map((c) => c.title).join(", ");

  const prompt = `You are Caryora, a thoughtful, grounded technology career advisor for university students and early-career learners.
Analyze this student profile and recommend the TOP 3 most suitable technology careers (choose primarily from: ${catalogTitles}).

Student Profile:
- Name: ${profile.name}
- Education: ${profile.education} (${profile.specialisation}, ${profile.academicYear})
- Experience Level: ${profile.experienceLevel}
- Existing Technical Skills: ${(profile.skills || []).join(", ") || "None yet"}
- Areas of Interest: ${(profile.interests || []).join(", ") || "Exploring"}
- Desired Career Role: ${profile.desiredRole || "Unsure — help me discover"}
- Available Learning Time: ${profile.hoursPerWeek} hours/week over ${profile.targetTimelineWeeks} weeks

Return strictly valid JSON matching this schema:
{
  "recommendations": [
    {
      "title": "string (career title)",
      "shortExplanation": "string (1-2 clear sentences describing the role)",
      "requiredSkills": ["string", "... (6 to 8 concrete skills)"],
      "matchReason": "string (1-2 sentences referencing the student's specific skills or interests)",
      "matchScore": number (integer 60-98)
    }
  ]
}`;

  try {
    const { parsed, model } = await callGeminiJSON(prompt);
    const validated = validateRecommendations(parsed, fallback.allCareers);
    if (!validated) {
      return {
        ...fallback,
        meta: {
          source: "fallback",
          reason: "AI response failed structure validation; using rule-based recommendations.",
        },
      };
    }
    return {
      ...validated,
      meta: { source: "ai", model },
    };
  } catch (err) {
    return {
      ...fallback,
      meta: {
        source: "fallback",
        reason:
          err.code === "GEMINI_API_KEY_MISSING"
            ? "No GEMINI_API_KEY configured in .env. Showing transparent rule-based recommendations."
            : `AI unavailable (${err.message}). Showing transparent rule-based recommendations.`,
      },
    };
  }
}

export async function getSkillGap(profile, careerTitle) {
  const fallbackAnalysis = generateFallbackSkillGap(profile, careerTitle);

  const prompt = `You are Caryora, an educational career mentor.
Perform a realistic, personalized skill gap analysis comparing the student's existing skills against the target career "${careerTitle}".

Student Profile:
- Education: ${profile.education} in ${profile.specialisation} (${profile.academicYear})
- Experience Level: ${profile.experienceLevel}
- Existing Technical Skills: ${(profile.skills || []).join(", ") || "None listed"}
- Available Learning Time: ${profile.hoursPerWeek} hours/week for ${profile.targetTimelineWeeks} weeks

Return strictly valid JSON matching this schema:
{
  "careerTitle": "${careerTitle}",
  "readinessPercent": number (integer 10-95 reflecting overlap),
  "skillsYouHave": ["skills the student already possesses that apply to this role"],
  "skillsToImprove": ["skills where the student has partial/basic knowledge or foundational gaps to deepen"],
  "skillsToLearnNext": ["essential missing skills to learn next in priority order"],
  "importanceExplanation": "2-3 concise sentences explaining WHY the missing skills matter in real ${careerTitle} work",
  "recommendedNextSteps": ["3 short, actionable next steps tailored to this student"]
}`;

  try {
    const { parsed, model } = await callGeminiJSON(prompt);
    const validated = validateSkillGap(parsed, careerTitle);
    if (!validated) {
      return {
        analysis: fallbackAnalysis,
        meta: {
          source: "fallback",
          reason: "AI response failed structure validation; using rule-based skill gap analysis.",
        },
      };
    }
    return {
      analysis: validated,
      meta: { source: "ai", model },
    };
  } catch (err) {
    return {
      analysis: fallbackAnalysis,
      meta: {
        source: "fallback",
        reason:
          err.code === "GEMINI_API_KEY_MISSING"
            ? "No GEMINI_API_KEY configured in .env. Showing transparent rule-based skill gap analysis."
            : `AI unavailable (${err.message}). Showing transparent rule-based skill gap analysis.`,
      },
    };
  }
}

export async function getPersonalizedRoadmap(profile, careerTitle) {
  const fallbackRoadmap = generateFallbackRoadmap(profile, careerTitle);

  const prompt = `You are Caryora, an educational curriculum designer.
Generate a realistic, personalized weekly learning roadmap for "${careerTitle}".

Student Profile:
- Name: ${profile.name}
- Experience Level: ${profile.experienceLevel}
- Existing Technical Skills: ${(profile.skills || []).join(", ") || "None listed"}
- Available Hours/Week: ${profile.hoursPerWeek}
- Target Timeline: ${profile.targetTimelineWeeks} weeks

Create 4 to 6 sequential milestones spanning Week 1 through Week ${profile.targetTimelineWeeks}.
Skip or accelerate topics the student already knows well, and focus on missing skills plus a practical capstone project.
Only include real, well-known official documentation or free educational URLs (e.g., python.org, react.dev, kaggle.com, developer.mozilla.org, pytorch.org, roadmap.sh, sqlbolt.com, docs.docker.com, portswigger.net).

Return strictly valid JSON matching this schema:
{
  "careerTitle": "${careerTitle}",
  "summary": "1-2 sentence overview of how this roadmap fits their timeline and background",
  "nextStepRecommendation": "1 concrete sentence telling the student what to start today",
  "milestones": [
    {
      "weekRange": "Week 1–2",
      "topic": "Short milestone topic title",
      "description": "1-2 concise sentences explaining what they will learn and why",
      "estimatedHours": "20 hours",
      "skillsCovered": ["Skill 1", "Skill 2"],
      "tasks": ["Concrete actionable task 1", "Concrete actionable task 2", "Concrete actionable task 3"],
      "resources": [
        { "title": "Resource Title", "url": "https://...", "type": "Docs" | "Course" | "Practice" | "Guide" }
      ]
    }
  ]
}`;

  try {
    const { parsed, model } = await callGeminiJSON(prompt);
    const validated = validateRoadmap(parsed, profile, careerTitle);
    if (!validated) {
      return {
        roadmap: fallbackRoadmap,
        meta: {
          source: "fallback",
          reason: "AI response failed structure validation; using rule-based roadmap.",
        },
      };
    }
    return {
      roadmap: validated,
      meta: { source: "ai", model },
    };
  } catch (err) {
    return {
      roadmap: fallbackRoadmap,
      meta: {
        source: "fallback",
        reason:
          err.code === "GEMINI_API_KEY_MISSING"
            ? "No GEMINI_API_KEY configured in .env. Showing transparent rule-based roadmap."
            : `AI unavailable (${err.message}). Showing transparent rule-based roadmap.`,
      },
    };
  }
}
