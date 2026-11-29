import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Plus, Sparkles, X } from "lucide-react";
import type { ExperienceLevel, StudentProfile } from "../types/caryora";
import { useCaryora } from "../context/CaryoraContext";

const EDUCATION_OPTIONS = [
  "B.Tech / B.E.",
  "B.Sc / BCA",
  "M.Tech / M.Sc / MCA",
  "Diploma / Bootcamp",
  "Self-taught / Other",
];

const YEAR_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "Final Year",
  "Recent Graduate / Working",
];

const SKILL_SUGGESTIONS = [
  "Python",
  "Basic Mathematics",
  "JavaScript",
  "TypeScript",
  "HTML & CSS",
  "React",
  "Node.js",
  "SQL",
  "Git",
  "Statistics",
  "Linear Algebra",
  "Data Analysis",
  "Machine Learning",
  "Linux",
  "Networking",
  "Docker",
];

const INTEREST_OPTIONS = [
  "Artificial Intelligence",
  "Web Development",
  "Data & Analytics",
  "Backend & Systems",
  "Cloud & DevOps",
  "Cybersecurity",
  "UI/UX & Product",
  "Research & Algorithms",
];

const DESIRED_ROLES = [
  "Not sure — help me discover",
  "AI/ML Engineer",
  "Software Engineer",
  "Full Stack Developer",
  "Data Scientist",
  "Data Analyst",
  "Cybersecurity Engineer",
  "Cloud Engineer",
];

const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

const HOURS_OPTIONS = [5, 8, 10, 15, 20];
const TIMELINE_OPTIONS = [4, 8, 12, 16, 24];

export const DEMO_PROFILE: StudentProfile = {
  name: "Aarav Sharma",
  education: "B.Tech / B.E.",
  specialisation: "Computer Science & Engineering",
  academicYear: "3rd Year",
  skills: ["Python", "Basic Mathematics", "Git", "HTML & CSS"],
  interests: ["Artificial Intelligence", "Data & Analytics", "Backend & Systems"],
  experienceLevel: "Beginner",
  desiredRole: "Not sure — help me discover",
  hoursPerWeek: 10,
  targetTimelineWeeks: 12,
};

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { profile, saveProfileAndDiscover, loadingDiscovery } = useCaryora();

  const [name, setName] = useState(profile?.name ?? "");
  const [education, setEducation] = useState(
    profile?.education ?? EDUCATION_OPTIONS[0]
  );
  const [specialisation, setSpecialisation] = useState(
    profile?.specialisation ?? ""
  );
  const [academicYear, setAcademicYear] = useState(
    profile?.academicYear ?? YEAR_OPTIONS[2]
  );
  const [skills, setSkills] = useState<string[]>(profile?.skills ?? []);
  const [customSkill, setCustomSkill] = useState("");
  const [interests, setInterests] = useState<string[]>(
    profile?.interests ?? []
  );
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    profile?.experienceLevel ?? "Beginner"
  );
  const [desiredRole, setDesiredRole] = useState(
    profile?.desiredRole ?? DESIRED_ROLES[0]
  );
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(
    profile?.hoursPerWeek ?? 10
  );
  const [targetTimelineWeeks, setTargetTimelineWeeks] = useState<number>(
    profile?.targetTimelineWeeks ?? 12
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const toggleItem = (
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    item: string
  ) => {
    setList((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleAddCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSkills((prev) => [...prev, trimmed]);
    }
    setCustomSkill("");
  };

  const applyDemoProfile = () => {
    setName(DEMO_PROFILE.name);
    setEducation(DEMO_PROFILE.education);
    setSpecialisation(DEMO_PROFILE.specialisation);
    setAcademicYear(DEMO_PROFILE.academicYear);
    setSkills(DEMO_PROFILE.skills);
    setInterests(DEMO_PROFILE.interests);
    setExperienceLevel(DEMO_PROFILE.experienceLevel);
    setDesiredRole(DEMO_PROFILE.desiredRole);
    setHoursPerWeek(DEMO_PROFILE.hoursPerWeek);
    setTargetTimelineWeeks(DEMO_PROFILE.targetTimelineWeeks);
    setValidationError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setValidationError("Please enter your name to personalize your space.");
      return;
    }
    if (!specialisation.trim()) {
      setValidationError(
        "Please enter your specialisation or field of study."
      );
      return;
    }
    if (interests.length === 0) {
      setValidationError("Please choose at least one area of interest.");
      return;
    }

    setValidationError(null);

    const payload: StudentProfile = {
      name: name.trim(),
      education,
      specialisation: specialisation.trim(),
      academicYear,
      skills,
      interests,
      experienceLevel,
      desiredRole,
      hoursPerWeek,
      targetTimelineWeeks,
    };

    await saveProfileAndDiscover(payload);
    navigate("/discover");
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: "var(--bg-secondary)",
    borderColor: "var(--border-color)",
    color: "var(--text-main)",
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "var(--accent-primary)" }}
          >
            STUDENT PROFILE
          </p>
          <h1
            className="font-serif-display text-3xl sm:text-4xl font-medium"
            style={{ color: "var(--text-main)" }}
          >
            Let&apos;s discover your universe.
          </h1>
          <p className="text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
            Tell us about your interests, skills and goals so Caryora can guide
            your next steps.
          </p>
        </div>

        <button
          type="button"
          onClick={applyDemoProfile}
          className="theme-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border shrink-0 cursor-pointer hover:opacity-85 self-start sm:self-auto"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--text-main)",
          }}
        >
          <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--planet-beige)" }} />
          Try Demo Profile
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="theme-card rounded-2xl p-6 sm:p-8 space-y-7"
        noValidate
      >
        {/* Basic Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="student-name"
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Name *
            </label>
            <input
              id="student-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Maya Lin"
              className="theme-input w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={inputStyle}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="student-education"
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Education
            </label>
            <select
              id="student-education"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              className="theme-input w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={inputStyle}
            >
              {EDUCATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="student-specialisation"
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Specialisation *
            </label>
            <input
              id="student-specialisation"
              type="text"
              value={specialisation}
              onChange={(e) => setSpecialisation(e.target.value)}
              placeholder="e.g., Computer Science, AI & Data"
              className="theme-input w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={inputStyle}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="student-year"
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Current academic year
            </label>
            <select
              id="student-year"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="theme-input w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2"
              style={inputStyle}
            >
              {YEAR_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Technical Skills Multi-select */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Existing technical skills
            </label>
            <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {skills.length} selected
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {Array.from(new Set([...SKILL_SUGGESTIONS, ...skills])).map((skill) => {
              const selected = skills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleItem(setSkills, skill)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors inline-flex items-center gap-1"
                  style={{
                    backgroundColor: selected
                      ? "var(--accent-primary)"
                      : "var(--bg-secondary)",
                    borderColor: selected
                      ? "var(--accent-primary)"
                      : "var(--border-color)",
                    color: selected
                      ? "var(--btn-text-on-accent)"
                      : "var(--text-secondary)",
                  }}
                >
                  {skill}
                  {selected && !SKILL_SUGGESTIONS.includes(skill) && (
                    <X className="w-3 h-3" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddCustomSkill();
                }
              }}
              placeholder="Add another skill (e.g., C++, Figma, TensorFlow)"
              className="theme-input flex-1 px-3.5 py-2 rounded-xl border text-sm focus:outline-none"
              style={inputStyle}
            />
            <button
              type="button"
              onClick={handleAddCustomSkill}
              className="px-3.5 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
                color: "var(--text-main)",
              }}
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>

        {/* Areas of Interest */}
        <div className="space-y-2.5">
          <label
            className="block text-sm font-medium"
            style={{ color: "var(--text-main)" }}
          >
            Areas of interest *
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const selected = interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleItem(setInterests, interest)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors"
                  style={{
                    backgroundColor: selected
                      ? "var(--accent-secondary-soft)"
                      : "var(--bg-secondary)",
                    borderColor: selected
                      ? "var(--accent-secondary)"
                      : "var(--border-color)",
                    color: selected ? "var(--text-main)" : "var(--text-secondary)",
                  }}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        {/* Experience, Desired Role, Hours & Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Experience level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {EXPERIENCE_LEVELS.map((lvl) => {
                const active = experienceLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setExperienceLevel(lvl)}
                    className="py-2 px-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active
                        ? "var(--accent-primary)"
                        : "var(--bg-secondary)",
                      borderColor: active
                        ? "var(--accent-primary)"
                        : "var(--border-color)",
                      color: active
                        ? "var(--btn-text-on-accent)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="desired-role"
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Desired career role
            </label>
            <select
              id="desired-role"
              value={desiredRole}
              onChange={(e) => setDesiredRole(e.target.value)}
              className="theme-input w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none"
              style={inputStyle}
            >
              {DESIRED_ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="learning-hours"
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Available learning hours / week
            </label>
            <select
              id="learning-hours"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="theme-input w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none"
              style={inputStyle}
            >
              {HOURS_OPTIONS.map((hrs) => (
                <option key={hrs} value={hrs}>
                  {hrs} hours / week
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="target-timeline"
              className="block text-sm font-medium"
              style={{ color: "var(--text-main)" }}
            >
              Target timeline
            </label>
            <select
              id="target-timeline"
              value={targetTimelineWeeks}
              onChange={(e) => setTargetTimelineWeeks(Number(e.target.value))}
              className="theme-input w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none"
              style={inputStyle}
            >
              {TIMELINE_OPTIONS.map((wks) => (
                <option key={wks} value={wks}>
                  {wks} weeks
                </option>
              ))}
            </select>
          </div>
        </div>

        {validationError && (
          <div
            className="px-4 py-3 rounded-xl border text-sm"
            role="alert"
            style={{
              backgroundColor: "var(--planet-beige-soft)",
              borderColor: "var(--planet-beige)",
              color: "var(--text-main)",
            }}
          >
            {validationError}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Saved locally in your browser. You can update this anytime.
          </p>

          <button
            type="submit"
            disabled={loadingDiscovery}
            className="theme-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-60"
            style={{
              backgroundColor: "var(--accent-primary)",
              color: "var(--btn-text-on-accent)",
            }}
          >
            {loadingDiscovery ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing your universe...
              </>
            ) : (
              "Find my direction →"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
