import type {
  CareerRecommendation,
  DiscoveryResult,
  LearningRoadmap,
  RoadmapResult,
  SkillGapResult,
  StudentProfile,
} from "../types/caryora";

/**
 * Lightweight emergency fallback used ONLY when the backend Express server
 * itself is unreachable (e.g., user launched Vite without starting the server).
 */
const OFFLINE_CAREERS: CareerRecommendation[] = [
  {
    id: "ai-ml-engineer",
    title: "AI/ML Engineer",
    shortExplanation:
      "Design, train, and deploy machine learning models and intelligent systems that learn from data.",
    requiredSkills: [
      "Python",
      "Basic Mathematics",
      "Statistics",
      "Linear Algebra",
      "Data Analysis",
      "Machine Learning",
      "Deep Learning",
      "Git",
    ],
    matchReason:
      "Matches strong analytical foundations and interest in building intelligent, data-driven software.",
    matchScore: 88,
  },
  {
    id: "software-engineer",
    title: "Software Engineer",
    shortExplanation:
      "Architect, build, and maintain reliable software systems using computer science fundamentals and clean code.",
    requiredSkills: [
      "Python",
      "JavaScript",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "SQL",
      "Git",
      "Testing",
      "System Design",
    ],
    matchReason:
      "Builds directly on core programming skills and systematic problem-solving.",
    matchScore: 84,
  },
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    shortExplanation:
      "Create complete web applications from responsive user interfaces to backend APIs and databases.",
    requiredSkills: [
      "HTML & CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "SQL",
      "REST APIs",
      "Git",
    ],
    matchReason:
      "Ideal for turning ideas into end-to-end interactive web products.",
    matchScore: 81,
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    shortExplanation:
      "Extract actionable insights from complex datasets using statistics, experimentation, and predictive modeling.",
    requiredSkills: [
      "Python",
      "Statistics",
      "SQL",
      "Data Analysis",
      "Data Visualization",
      "Machine Learning",
      "Basic Mathematics",
    ],
    matchReason:
      "Combines statistical thinking with coding to answer high-impact questions.",
    matchScore: 79,
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    shortExplanation:
      "Turn raw operational data into clear reports, dashboards, and strategic insights.",
    requiredSkills: [
      "SQL",
      "Excel / Spreadsheets",
      "Data Visualization",
      "Data Analysis",
      "Statistics",
      "Python",
    ],
    matchReason:
      "Strong fit for structured analysis and clear visual storytelling.",
    matchScore: 76,
  },
  {
    id: "cybersecurity-engineer",
    title: "Cybersecurity Engineer",
    shortExplanation:
      "Protect networks, applications, and cloud infrastructure by identifying vulnerabilities and hardening systems.",
    requiredSkills: [
      "Networking",
      "Linux",
      "Python",
      "Security Fundamentals",
      "Web Security (OWASP)",
      "Cloud Security",
      "Git",
    ],
    matchReason:
      "Suited for curious builders who enjoy defending systems and understanding how software works under the hood.",
    matchScore: 73,
  },
  {
    id: "cloud-engineer",
    title: "Cloud Engineer",
    shortExplanation:
      "Design, automate, and operate scalable cloud infrastructure, containers, and CI/CD pipelines.",
    requiredSkills: [
      "Linux",
      "Networking",
      "Docker",
      "Cloud Platforms (AWS/GCP/Azure)",
      "CI/CD",
      "Infrastructure as Code",
      "Python",
      "Git",
    ],
    matchReason:
      "Great match for infrastructure automation and scalable platform architecture.",
    matchScore: 72,
  },
];

function norm(s: string): string {
  return s.trim().toLowerCase();
}

export function offlineDiscover(profile: StudentProfile, reason: string): DiscoveryResult {
  const skillSet = new Set(profile.skills.map(norm));
  const desired = norm(profile.desiredRole);

  const scored = OFFLINE_CAREERS.map((career) => {
    const overlap = career.requiredSkills.filter((r) => skillSet.has(norm(r))).length;
    const bonus = desired && career.title.toLowerCase() === desired ? 12 : 0;
    const score = Math.min(97, Math.max(58, 65 + overlap * 5 + bonus));
    return { ...career, matchScore: score };
  }).sort((a, b) => b.matchScore - a.matchScore);

  return {
    recommendations: scored.slice(0, 3),
    allCareers: scored,
    meta: { source: "fallback", reason },
  };
}

export function offlineSkillGap(
  profile: StudentProfile,
  careerTitle: string,
  reason: string
): SkillGapResult {
  const career =
    OFFLINE_CAREERS.find((c) => norm(c.title) === norm(careerTitle)) || OFFLINE_CAREERS[0];
  const userSet = new Set(profile.skills.map(norm));

  const skillsYouHave = career.requiredSkills.filter((r) => userSet.has(norm(r)));
  const missing = career.requiredSkills.filter((r) => !userSet.has(norm(r)));
  const splitAt = Math.min(2, Math.floor(missing.length / 2));

  return {
    analysis: {
      careerTitle: career.title,
      readinessPercent: Math.min(
        95,
        Math.max(15, Math.round((skillsYouHave.length / career.requiredSkills.length) * 100))
      ),
      skillsYouHave,
      skillsToImprove: missing.slice(0, splitAt),
      skillsToLearnNext: missing.slice(splitAt),
      importanceExplanation: `${career.title} builds progressively: your current skills create a base, while the remaining capabilities enable you to design, evaluate, and ship real-world projects independently.`,
      recommendedNextSteps: [
        missing[0]
          ? `Focus your first milestone on ${missing[0]}.`
          : `Deepen applied projects in ${career.title}.`,
        `Commit ${profile.hoursPerWeek} hours/week across your ${profile.targetTimelineWeeks}-week plan.`,
      ],
    },
    meta: { source: "fallback", reason },
  };
}

export function offlineRoadmap(
  profile: StudentProfile,
  careerTitle: string,
  reason: string
): RoadmapResult {
  const career =
    OFFLINE_CAREERS.find((c) => norm(c.title) === norm(careerTitle)) || OFFLINE_CAREERS[0];
  const weeks = Math.max(4, profile.targetTimelineWeeks || 12);
  const step = Math.max(1, Math.floor(weeks / 4));

  const milestones: LearningRoadmap["milestones"] = [
    {
      id: `${career.id}-off-1`,
      weekRange: `Week 1–${step}`,
      topic: `${career.requiredSkills[0] || "Core"} & Foundations`,
      description: `Establish a reliable foundation for ${career.title} work.`,
      estimatedHours: `${step * profile.hoursPerWeek} hours`,
      skillsCovered: career.requiredSkills.slice(0, 2),
      tasks: [
        {
          id: `${career.id}-off-1-t1`,
          title: `Review core concepts in ${career.requiredSkills[0] || "programming"}`,
          completed: false,
        },
        {
          id: `${career.id}-off-1-t2`,
          title: "Complete two guided hands-on exercises",
          completed: false,
        },
      ],
      resources: [
        { title: "roadmap.sh — Career Guides", url: "https://roadmap.sh/", type: "Guide" },
      ],
    },
    {
      id: `${career.id}-off-2`,
      weekRange: `Week ${step + 1}–${step * 2}`,
      topic: `${career.requiredSkills[2] || "Intermediate"} Practice`,
      description: "Bridge theory and practice with structured problem sets.",
      estimatedHours: `${step * profile.hoursPerWeek} hours`,
      skillsCovered: career.requiredSkills.slice(2, 4),
      tasks: [
        {
          id: `${career.id}-off-2-t1`,
          title: `Build a small practice script or module using ${career.requiredSkills[2] || "core tools"}`,
          completed: false,
        },
        {
          id: `${career.id}-off-2-t2`,
          title: "Document takeaways and edge cases in notes",
          completed: false,
        },
      ],
      resources: [
        { title: "freeCodeCamp Curriculum", url: "https://www.freecodecamp.org/learn", type: "Course" },
      ],
    },
    {
      id: `${career.id}-off-3`,
      weekRange: `Week ${step * 2 + 1}–${step * 3}`,
      topic: `${career.requiredSkills[4] || "Applied"} Systems`,
      description: "Combine core skills into multi-step workflows.",
      estimatedHours: `${step * profile.hoursPerWeek} hours`,
      skillsCovered: career.requiredSkills.slice(4, 6),
      tasks: [
        {
          id: `${career.id}-off-3-t1`,
          title: `Practice ${career.requiredSkills[4] || "applied engineering"} on a real dataset or app`,
          completed: false,
        },
        {
          id: `${career.id}-off-3-t2`,
          title: "Add tests and version control with Git",
          completed: false,
        },
      ],
      resources: [
        { title: "MDN / Official Docs", url: "https://developer.mozilla.org/", type: "Docs" },
      ],
    },
    {
      id: `${career.id}-off-4`,
      weekRange: `Week ${step * 3 + 1}–${weeks}`,
      topic: "Capstone Portfolio Project",
      description: `Deliver an end-to-end ${career.title} project demonstrating industry readiness.`,
      estimatedHours: `${Math.max(1, weeks - step * 3) * profile.hoursPerWeek} hours`,
      skillsCovered: career.requiredSkills.slice(-2),
      tasks: [
        {
          id: `${career.id}-off-4-t1`,
          title: "Build and test your capstone project end-to-end",
          completed: false,
        },
        {
          id: `${career.id}-off-4-t2`,
          title: "Write a clear README explaining architecture and results",
          completed: false,
        },
      ],
      resources: [
        { title: "GitHub Docs — Writing a README", url: "https://docs.github.com/en/repositories", type: "Guide" },
      ],
    },
  ];

  return {
    roadmap: {
      careerTitle: career.title,
      timelineWeeks: weeks,
      hoursPerWeek: profile.hoursPerWeek,
      summary: `A ${weeks}-week ${career.title} plan paced at ${profile.hoursPerWeek} hours/week.`,
      nextStepRecommendation: `Start ${milestones[0].weekRange}: ${milestones[0].tasks[0].title}.`,
      milestones,
    },
    meta: { source: "fallback", reason },
  };
}
