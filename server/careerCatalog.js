export const CAREER_CATALOG = [
  {
    id: "ai-ml-engineer",
    title: "AI/ML Engineer",
    shortExplanation:
      "Design, train, and deploy machine learning models and intelligent systems that learn from data and power modern AI applications.",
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
    interestTags: [
      "Artificial Intelligence",
      "Data & Analytics",
      "Research & Algorithms",
      "Backend & Systems",
    ],
    importanceSummary:
      "AI/ML systems rely heavily on mathematical foundations (Statistics and Linear Algebra) to understand model behavior, Data Analysis to prepare reliable training datasets, and Machine/Deep Learning frameworks to build and evaluate production models.",
    defaultMilestones: [
      {
        topic: "Python & Mathematical Foundations",
        description:
          "Strengthen Python programming fluency alongside vectors, matrices, and core calculus concepts used in ML.",
        skillsCovered: ["Python", "Linear Algebra", "Basic Mathematics"],
        tasks: [
          "Write clean Python scripts using functions, list comprehensions, and OOP",
          "Practice matrix operations and dot products with NumPy",
          "Review derivatives, gradients, and how optimization works",
        ],
        resources: [
          {
            title: "3Blue1Brown — Essence of Linear Algebra",
            url: "https://www.3blue1brown.com/topics/linear-algebra",
            type: "Course",
          },
          {
            title: "NumPy Quickstart Official Guide",
            url: "https://numpy.org/doc/stable/user/quickstart.html",
            type: "Docs",
          },
        ],
      },
      {
        topic: "Statistics & Exploratory Data Analysis",
        description:
          "Learn probability distributions, hypothesis testing, and data cleaning with Pandas and Matplotlib.",
        skillsCovered: ["Statistics", "Data Analysis"],
        tasks: [
          "Explore a real CSV dataset using Pandas filtering and grouping",
          "Calculate mean, variance, correlation, and visualize distributions",
          "Handle missing values, outliers, and feature scaling cleanly",
        ],
        resources: [
          {
            title: "Kaggle Learn — Pandas & Data Cleaning",
            url: "https://www.kaggle.com/learn/pandas",
            type: "Practice",
          },
          {
            title: "StatQuest — Statistics Fundamentals",
            url: "https://statquest.org/video-index/",
            type: "Course",
          },
        ],
      },
      {
        topic: "Classical Machine Learning",
        description:
          "Master supervised and unsupervised algorithms, cross-validation, and evaluation metrics with scikit-learn.",
        skillsCovered: ["Machine Learning"],
        tasks: [
          "Build regression and classification pipelines in scikit-learn",
          "Evaluate models with precision, recall, F1, and ROC-AUC",
          "Apply train/validation splits and avoid data leakage",
        ],
        resources: [
          {
            title: "Kaggle Learn — Intro to Machine Learning",
            url: "https://www.kaggle.com/learn/intro-to-machine-learning",
            type: "Practice",
          },
          {
            title: "Scikit-learn User Guide",
            url: "https://scikit-learn.org/stable/user_guide.html",
            type: "Docs",
          },
        ],
      },
      {
        topic: "Model Tuning & Feature Engineering",
        description:
          "Improve model accuracy using ensemble methods, hyperparameter tuning, and structured feature engineering.",
        skillsCovered: ["Machine Learning", "Data Analysis"],
        tasks: [
          "Train Random Forest and Gradient Boosted Trees on tabular data",
          "Use cross-validation and grid/random search for tuning",
          "Version experiments and track metrics cleanly with Git",
        ],
        resources: [
          {
            title: "Google Machine Learning Crash Course",
            url: "https://developers.google.com/machine-learning/crash-course",
            type: "Course",
          },
        ],
      },
      {
        topic: "Deep Learning & Neural Networks",
        description:
          "Understand neural network architectures, backpropagation, and build models using PyTorch.",
        skillsCovered: ["Deep Learning"],
        tasks: [
          "Implement a multi-layer perceptron in PyTorch",
          "Train an image or text classifier using transfer learning",
          "Monitor training/validation loss curves to prevent overfitting",
        ],
        resources: [
          {
            title: "PyTorch Official Tutorials",
            url: "https://pytorch.org/tutorials/",
            type: "Docs",
          },
          {
            title: "fast.ai — Practical Deep Learning",
            url: "https://course.fast.ai/",
            type: "Course",
          },
        ],
      },
      {
        topic: "End-to-End AI Portfolio Project",
        description:
          "Build, evaluate, and ship a complete ML/AI project with a clean API, README, and reproducible setup.",
        skillsCovered: ["Machine Learning", "Deep Learning", "Git"],
        tasks: [
          "Select a real-world problem and document dataset & evaluation criteria",
          "Package the trained model behind a lightweight API endpoint",
          "Publish code, metrics, and demo instructions to GitHub",
        ],
        resources: [
          {
            title: "Made With ML — MLOps & Production Guides",
            url: "https://madewithml.com/",
            type: "Guide",
          },
        ],
      },
    ],
  },
  {
    id: "software-engineer",
    title: "Software Engineer",
    shortExplanation:
      "Architect, build, and maintain reliable software systems using strong computer science fundamentals, clean code, and testing.",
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
    interestTags: [
      "Backend & Systems",
      "Web Development",
      "Research & Algorithms",
      "Cloud & DevOps",
    ],
    importanceSummary:
      "Software engineering depends on Data Structures & Algorithms to write efficient code, Git and Testing to collaborate safely at scale, and SQL plus System Design to build dependable backend services.",
    defaultMilestones: [
      {
        topic: "Core Language Fluency & Clean Code",
        description:
          "Solidify programming fundamentals, modular functions, error handling, and object-oriented design.",
        skillsCovered: ["Python", "Object-Oriented Programming", "Git"],
        tasks: [
          "Build a CLI utility using clean modules and classes",
          "Practice Git branching, pull requests, and merge conflict resolution",
          "Write readable docstrings and structured error handling",
        ],
        resources: [
          {
            title: "Missing Semester of Your CS Education (MIT)",
            url: "https://missing.csail.mit.edu/",
            type: "Course",
          },
        ],
      },
      {
        topic: "Data Structures & Problem Solving",
        description:
          "Master arrays, hash maps, trees, graphs, recursion, and time/space complexity analysis.",
        skillsCovered: ["Data Structures & Algorithms"],
        tasks: [
          "Implement stacks, queues, hash maps, and binary trees from scratch",
          "Solve 15 progressive problems covering two-pointers, BFS, and DFS",
          "Analyze Big-O complexity for every solution you write",
        ],
        resources: [
          {
            title: "NeetCode Practice Roadmap",
            url: "https://neetcode.io/roadmap",
            type: "Practice",
          },
        ],
      },
      {
        topic: "Databases, SQL & Backend APIs",
        description:
          "Design relational schemas, write analytical SQL queries, and expose clean REST APIs.",
        skillsCovered: ["SQL", "JavaScript"],
        tasks: [
          "Design normalized tables with primary and foreign keys",
          "Practice JOINs, aggregations, and indexing in PostgreSQL/SQLite",
          "Build a CRUD REST API with input validation",
        ],
        resources: [
          {
            title: "SQLBolt — Interactive SQL Lessons",
            url: "https://sqlbolt.com/",
            type: "Practice",
          },
        ],
      },
      {
        topic: "Automated Testing & Reliability",
        description:
          "Write unit and integration tests, debug systematically, and set up CI checks.",
        skillsCovered: ["Testing"],
        tasks: [
          "Write unit tests covering edge cases and failure modes",
          "Set up a GitHub Actions workflow to run tests automatically",
          "Refactor one existing project with 80%+ test coverage",
        ],
        resources: [
          {
            title: "Martin Fowler — Practical Test Pyramid",
            url: "https://martinfowler.com/articles/practical-test-pyramid.html",
            type: "Guide",
          },
        ],
      },
      {
        topic: "System Design Basics & Capstone",
        description:
          "Understand caching, rate limiting, scalability trade-offs, and ship a well-documented capstone project.",
        skillsCovered: ["System Design", "Testing", "Git"],
        tasks: [
          "Study load balancing, caching, and database indexing patterns",
          "Write an architecture diagram and README for a full service",
          "Deploy your service and verify monitoring/logging",
        ],
        resources: [
          {
            title: "System Design Primer",
            url: "https://github.com/donnemartin/system-design-primer",
            type: "Guide",
          },
        ],
      },
    ],
  },
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    shortExplanation:
      "Create complete web applications from responsive user interfaces to backend APIs, databases, and cloud deployment.",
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
    interestTags: [
      "Web Development",
      "UI/UX & Product",
      "Backend & Systems",
      "Mobile Apps",
    ],
    importanceSummary:
      "Full Stack Developers connect user-facing interfaces (HTML/CSS, TypeScript, React) with server logic and persistence (Node.js, REST APIs, SQL) so a product works end-to-end.",
    defaultMilestones: [
      {
        topic: "Modern Web Foundations & TypeScript",
        description:
          "Build accessible layouts with semantic HTML, responsive CSS, and type-safe JavaScript.",
        skillsCovered: ["HTML & CSS", "JavaScript", "TypeScript"],
        tasks: [
          "Build a responsive multi-section layout using CSS Grid and Flexbox",
          "Practice async/await, fetch API, and TypeScript interfaces",
          "Audit accessibility with keyboard navigation and semantic tags",
        ],
        resources: [
          {
            title: "MDN Web Docs — Learn Web Development",
            url: "https://developer.mozilla.org/en-US/docs/Learn",
            type: "Docs",
          },
        ],
      },
      {
        topic: "Component Architecture with React",
        description:
          "Build interactive single-page applications using hooks, state management, and routing.",
        skillsCovered: ["React", "TypeScript"],
        tasks: [
          "Create reusable, accessible UI components with typed props",
          "Manage form state, validation, and localStorage persistence",
          "Implement client-side routing across multiple views",
        ],
        resources: [
          {
            title: "React Official Documentation",
            url: "https://react.dev/learn",
            type: "Docs",
          },
        ],
      },
      {
        topic: "Backend Services, APIs & Databases",
        description:
          "Build Express/Node.js APIs connected to a relational database with clean validation.",
        skillsCovered: ["Node.js", "REST APIs", "SQL"],
        tasks: [
          "Design REST endpoints with proper HTTP status codes and error handling",
          "Connect a database schema and write parameterized queries",
          "Protect secrets using environment variables (.env)",
        ],
        resources: [
          {
            title: "Full Stack Open (University of Helsinki)",
            url: "https://fullstackopen.com/en/",
            type: "Course",
          },
        ],
      },
      {
        topic: "Authentication, Deployment & Capstone",
        description:
          "Add user sessions, polish UI edge cases, and deploy a full-stack application online.",
        skillsCovered: ["Git", "REST APIs", "React"],
        tasks: [
          "Implement authentication and protected routes cleanly",
          "Connect frontend and backend in a production build",
          "Publish repository with clear setup instructions",
        ],
        resources: [
          {
            title: "roadmap.sh — Full Stack Roadmap",
            url: "https://roadmap.sh/full-stack",
            type: "Guide",
          },
        ],
      },
    ],
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    shortExplanation:
      "Extract actionable insights from complex datasets using statistics, experimentation, predictive modeling, and storytelling.",
    requiredSkills: [
      "Python",
      "Statistics",
      "SQL",
      "Data Analysis",
      "Data Visualization",
      "Machine Learning",
      "Basic Mathematics",
    ],
    interestTags: [
      "Data & Analytics",
      "Artificial Intelligence",
      "Research & Algorithms",
    ],
    importanceSummary:
      "Data Science blends Statistics and SQL to ask rigorous questions of real data, Data Visualization to communicate findings clearly, and Machine Learning to forecast future outcomes.",
    defaultMilestones: [
      {
        topic: "Python & SQL for Data Retrieval",
        description:
          "Query relational databases efficiently and manipulate structured datasets in Python.",
        skillsCovered: ["Python", "SQL", "Data Analysis"],
        tasks: [
          "Write SQL queries with window functions and CTEs",
          "Load, clean, and merge multi-table datasets in Pandas",
        ],
        resources: [
          {
            title: "Mode SQL Tutorial",
            url: "https://mode.com/sql-tutorial/",
            type: "Practice",
          },
        ],
      },
      {
        topic: "Statistical Inference & A/B Testing",
        description:
          "Apply probability, confidence intervals, and hypothesis testing to real product decisions.",
        skillsCovered: ["Statistics", "Basic Mathematics"],
        tasks: [
          "Design and analyze a simulated A/B experiment",
          "Interpret p-values, effect sizes, and statistical power",
        ],
        resources: [
          {
            title: "Khan Academy — Statistics & Probability",
            url: "https://www.khanacademy.org/math/statistics-probability",
            type: "Course",
          },
        ],
      },
      {
        topic: "Data Visualization & Storytelling",
        description:
          "Communicate trends, uncertainty, and business insights clearly through crisp charts.",
        skillsCovered: ["Data Visualization", "Data Analysis"],
        tasks: [
          "Create exploratory and explanatory plots in Matplotlib/Seaborn",
          "Write an executive summary translating metrics into recommendations",
        ],
        resources: [
          {
            title: "Kaggle Learn — Data Visualization",
            url: "https://www.kaggle.com/learn/data-visualization",
            type: "Practice",
          },
        ],
      },
      {
        topic: "Predictive Modeling Capstone",
        description:
          "Build and interpret a predictive model and present insights in a clean portfolio notebook.",
        skillsCovered: ["Machine Learning", "Data Analysis"],
        tasks: [
          "Train baseline and tree-based models with feature importance analysis",
          "Document assumptions, limitations, and business impact",
        ],
        resources: [
          {
            title: "Kaggle Learn — Intermediate Machine Learning",
            url: "https://www.kaggle.com/learn/intermediate-machine-learning",
            type: "Practice",
          },
        ],
      },
    ],
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    shortExplanation:
      "Turn raw operational data into clear reports, dashboards, and strategic insights that guide team decisions.",
    requiredSkills: [
      "SQL",
      "Excel / Spreadsheets",
      "Data Visualization",
      "Data Analysis",
      "Statistics",
      "Python",
    ],
    interestTags: [
      "Data & Analytics",
      "UI/UX & Product",
    ],
    importanceSummary:
      "Data Analysts rely on SQL and Spreadsheets daily to slice metrics accurately, Statistics to avoid misleading conclusions, and Data Visualization to make trends effortless for stakeholders to read.",
    defaultMilestones: [
      {
        topic: "Spreadsheet Modeling & Core Metrics",
        description:
          "Master pivot tables, lookup formulas, cohort tables, and KPI definitions.",
        skillsCovered: ["Excel / Spreadsheets", "Data Analysis"],
        tasks: [
          "Clean messy tabular records and build a summary KPI sheet",
          "Practice VLOOKUP/XLOOKUP, INDEX-MATCH, and pivot tables",
        ],
        resources: [
          {
            title: "Google Data Analytics Guide",
            url: "https://www.coursera.org/professional-certificates/google-data-analytics",
            type: "Course",
          },
        ],
      },
      {
        topic: "SQL Querying & Data Cleaning",
        description:
          "Write reliable analytical queries using joins, groupings, and window functions.",
        skillsCovered: ["SQL"],
        tasks: [
          "Answer 10 business questions against a sample e-commerce database",
          "Write reusable views and validate row counts after joins",
        ],
        resources: [
          {
            title: "SQLZoo Interactive Practice",
            url: "https://sqlzoo.net/",
            type: "Practice",
          },
        ],
      },
      {
        topic: "BI Dashboards & Statistical Literacy",
        description:
          "Design clear dashboards and apply descriptive statistics to evaluate performance changes.",
        skillsCovered: ["Data Visualization", "Statistics"],
        tasks: [
          "Build a clean 3-view dashboard focused on actionable decisions",
          "Identify seasonality vs genuine anomalies in time-series metrics",
        ],
        resources: [
          {
            title: "Storytelling with Data — Guides",
            url: "https://www.storytellingwithdata.com/blog",
            type: "Guide",
          },
        ],
      },
      {
        topic: "Python Automation & Case Study",
        description:
          "Automate recurring reporting workflows with Python and publish a complete case study.",
        skillsCovered: ["Python", "Data Analysis"],
        tasks: [
          "Write a Pandas script to clean and summarize weekly CSV exports",
          "Publish a clear portfolio case study with visual findings",
        ],
        resources: [
          {
            title: "Kaggle Learn — Pandas",
            url: "https://www.kaggle.com/learn/pandas",
            type: "Practice",
          },
        ],
      },
    ],
  },
  {
    id: "cybersecurity-engineer",
    title: "Cybersecurity Engineer",
    shortExplanation:
      "Protect networks, applications, and cloud infrastructure by identifying vulnerabilities, hardening systems, and responding to threats.",
    requiredSkills: [
      "Networking",
      "Linux",
      "Python",
      "Security Fundamentals",
      "Web Security (OWASP)",
      "Cloud Security",
      "Git",
    ],
    interestTags: [
      "Cybersecurity",
      "Backend & Systems",
      "Cloud & DevOps",
    ],
    importanceSummary:
      "Security engineering requires deep Networking and Linux fluency to understand how traffic and hosts behave, paired with OWASP Web Security and scripting to automate audits and defend applications.",
    defaultMilestones: [
      {
        topic: "Linux & Networking Fundamentals",
        description:
          "Understand TCP/IP, DNS, HTTP, Linux permissions, processes, and packet inspection.",
        skillsCovered: ["Linux", "Networking"],
        tasks: [
          "Practice Linux shell navigation, file permissions, and systemd services",
          "Inspect HTTP/TLS and DNS traffic using Wireshark or tcpdump",
        ],
        resources: [
          {
            title: "TryHackMe — Pre-Security Path",
            url: "https://tryhackme.com/path/outline/presecurity",
            type: "Practice",
          },
        ],
      },
      {
        topic: "Security Fundamentals & Cryptography",
        description:
          "Learn threat modeling, authentication, hashing, encryption, and least-privilege access.",
        skillsCovered: ["Security Fundamentals"],
        tasks: [
          "Map threats and trust boundaries for a sample web app",
          "Compare symmetric encryption, asymmetric keys, and password hashing",
        ],
        resources: [
          {
            title: "roadmap.sh — Cyber Security",
            url: "https://roadmap.sh/cyber-security",
            type: "Guide",
          },
        ],
      },
      {
        topic: "Web Application Security (OWASP)",
        description:
          "Identify and remediate injection, XSS, broken access control, and CSRF vulnerabilities.",
        skillsCovered: ["Web Security (OWASP)", "Python"],
        tasks: [
          "Complete hands-on labs for OWASP Top 10 vulnerabilities",
          "Write a Python script to check HTTP security headers across endpoints",
        ],
        resources: [
          {
            title: "PortSwigger Web Security Academy",
            url: "https://portswigger.net/web-security",
            type: "Practice",
          },
        ],
      },
      {
        topic: "Cloud Hardening & Defensive Capstone",
        description:
          "Audit IAM policies, log monitoring, and write a security assessment report.",
        skillsCovered: ["Cloud Security", "Git"],
        tasks: [
          "Review IAM least-privilege policies and secret management practices",
          "Document vulnerabilities and concrete fixes in a structured report",
        ],
        resources: [
          {
            title: "OWASP Cheat Sheet Series",
            url: "https://cheatsheetseries.owasp.org/",
            type: "Docs",
          },
        ],
      },
    ],
  },
  {
    id: "cloud-engineer",
    title: "Cloud Engineer",
    shortExplanation:
      "Design, automate, and operate scalable cloud infrastructure, containers, CI/CD pipelines, and resilient services.",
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
    interestTags: [
      "Cloud & DevOps",
      "Backend & Systems",
      "Cybersecurity",
    ],
    importanceSummary:
      "Cloud Engineers rely on Linux and Networking as bedrock skills, Docker and CI/CD to ship software reliably, and Infrastructure as Code to make cloud environments repeatable and secure.",
    defaultMilestones: [
      {
        topic: "Linux, Shell Scripting & Networking",
        description:
          "Build comfort in Linux terminals, SSH, DNS, routing, and basic Bash/Python automation.",
        skillsCovered: ["Linux", "Networking", "Python"],
        tasks: [
          "Automate log cleanup and health checks using Bash or Python",
          "Practice subnetting, DNS resolution, and firewall rules",
        ],
        resources: [
          {
            title: "Linux Journey",
            url: "https://linuxjourney.com/",
            type: "Course",
          },
        ],
      },
      {
        topic: "Containers & Docker",
        description:
          "Package applications cleanly into multi-stage Docker images and compose local services.",
        skillsCovered: ["Docker", "Git"],
        tasks: [
          "Write a clean, small Dockerfile for a web service",
          "Run an app + database stack locally using Docker Compose",
        ],
        resources: [
          {
            title: "Docker Official Get Started Guide",
            url: "https://docs.docker.com/get-started/",
            type: "Docs",
          },
        ],
      },
      {
        topic: "Cloud Core Services & CI/CD",
        description:
          "Deploy compute, storage, IAM, and automated build/test pipelines in the cloud.",
        skillsCovered: ["Cloud Platforms (AWS/GCP/Azure)", "CI/CD"],
        tasks: [
          "Configure IAM roles with least privilege and object storage",
          "Build a GitHub Actions pipeline that tests and builds a container",
        ],
        resources: [
          {
            title: "AWS Skill Builder — Cloud Essentials",
            url: "https://explore.skillbuilder.aws/learn",
            type: "Course",
          },
        ],
      },
      {
        topic: "Infrastructure as Code & Capstone",
        description:
          "Provision cloud resources declaratively with Terraform and document reliability practices.",
        skillsCovered: ["Infrastructure as Code", "Cloud Platforms (AWS/GCP/Azure)"],
        tasks: [
          "Write Terraform configs to provision network and compute resources",
          "Document architecture, cost awareness, and teardown steps",
        ],
        resources: [
          {
            title: "HashiCorp Terraform Tutorials",
            url: "https://developer.hashicorp.com/terraform/tutorials",
            type: "Docs",
          },
        ],
      },
    ],
  },
];

const SKILL_ALIASES = new Map([
  ["math", "basic mathematics"],
  ["mathematics", "basic mathematics"],
  ["maths", "basic mathematics"],
  ["basic math", "basic mathematics"],
  ["html", "html & css"],
  ["css", "html & css"],
  ["html/css", "html & css"],
  ["js", "javascript"],
  ["ts", "typescript"],
  ["dsa", "data structures & algorithms"],
  ["algorithms", "data structures & algorithms"],
  ["oop", "object-oriented programming"],
  ["ml", "machine learning"],
  ["dl", "deep learning"],
  ["aws", "cloud platforms (aws/gcp/azure)"],
  ["gcp", "cloud platforms (aws/gcp/azure)"],
  ["azure", "cloud platforms (aws/gcp/azure)"],
  ["cloud", "cloud platforms (aws/gcp/azure)"],
  ["excel", "excel / spreadsheets"],
  ["spreadsheets", "excel / spreadsheets"],
  ["terraform", "infrastructure as code"],
  ["iac", "infrastructure as code"],
  ["owasp", "web security (owasp)"],
  ["rest", "rest apis"],
  ["apis", "rest apis"],
  ["visualization", "data visualization"],
  ["matplotlib", "data visualization"],
  ["pandas", "data analysis"],
  ["numpy", "data analysis"],
]);

export function normalizeSkill(skill) {
  const cleaned = String(skill || "").trim().toLowerCase();
  return SKILL_ALIASES.get(cleaned) || cleaned;
}

export function findCareerByTitle(title) {
  const target = String(title || "").trim().toLowerCase();
  return (
    CAREER_CATALOG.find(
      (c) =>
        c.title.toLowerCase() === target ||
        c.id.toLowerCase() === target ||
        c.title.toLowerCase().includes(target)
    ) || CAREER_CATALOG[0]
  );
}

/**
 * Deterministic rule-based career recommendation engine.
 * Scores each role by skill overlap, interest alignment, and explicit desired role.
 */
export function generateFallbackRecommendations(profile) {
  const userSkills = new Set((profile.skills || []).map(normalizeSkill));
  const userInterests = new Set(
    (profile.interests || []).map((i) => i.toLowerCase())
  );
  const desired = String(profile.desiredRole || "").toLowerCase();
  const isUnsure =
    !desired || desired.includes("not sure") || desired.includes("discover");

  const scored = CAREER_CATALOG.map((career) => {
    const reqNormalized = career.requiredSkills.map(normalizeSkill);
    const matchedSkills = career.requiredSkills.filter((_, idx) =>
      userSkills.has(reqNormalized[idx])
    );
    const matchedInterests = career.interestTags.filter((tag) =>
      userInterests.has(tag.toLowerCase())
    );

    const skillRatio = matchedSkills.length / Math.max(1, career.requiredSkills.length);
    const interestRatio =
      matchedInterests.length / Math.max(1, career.interestTags.length);

    let score = Math.round(45 + skillRatio * 30 + interestRatio * 22);
    if (!isUnsure && career.title.toLowerCase() === desired) {
      score = Math.min(98, score + 14);
    }

    const reasonParts = [];
    if (!isUnsure && career.title.toLowerCase() === desired) {
      reasonParts.push(`Aligns directly with your target goal of ${career.title}`);
    }
    if (matchedInterests.length > 0) {
      reasonParts.push(
        `matches your interest in ${matchedInterests.slice(0, 2).join(" & ")}`
      );
    }
    if (matchedSkills.length > 0) {
      reasonParts.push(
        `builds on your existing foundation in ${matchedSkills.slice(0, 3).join(", ")}`
      );
    }
    if (reasonParts.length === 0) {
      reasonParts.push(
        `offers a structured entry point for your ${profile.experienceLevel || "current"} level and ${profile.targetTimelineWeeks || 12}-week timeline`
      );
    }

    const matchReason =
      reasonParts[0].charAt(0).toUpperCase() + reasonParts[0].slice(1) +
      (reasonParts.length > 1 ? `, and ${reasonParts.slice(1).join(", ")}.` : ".");

    return {
      id: career.id,
      title: career.title,
      shortExplanation: career.shortExplanation,
      requiredSkills: career.requiredSkills,
      matchReason,
      matchScore: Math.min(98, Math.max(52, score)),
    };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);

  return {
    recommendations: scored.slice(0, 3),
    allCareers: scored,
  };
}

/**
 * Deterministic rule-based skill gap analyzer.
 */
export function generateFallbackSkillGap(profile, careerTitle) {
  const career = findCareerByTitle(careerTitle);
  const userSkills = new Set((profile.skills || []).map(normalizeSkill));
  const exp = profile.experienceLevel || "Beginner";

  const skillsYouHave = [];
  const missing = [];

  for (const req of career.requiredSkills) {
    if (userSkills.has(normalizeSkill(req))) {
      skillsYouHave.push(req);
    } else {
      missing.push(req);
    }
  }

  // Foundational skills the user has at Beginner level or first 1-2 core skills needing deepening
  const skillsToImprove = [];
  const skillsToLearnNext = [];

  if (exp === "Beginner" && skillsYouHave.length > 0) {
    skillsToImprove.push(...skillsYouHave.slice(0, 2).map((s) => `${s} (applied depth)`));
  }

  if (missing.length > 2) {
    skillsToImprove.push(...missing.slice(0, Math.min(2, Math.floor(missing.length / 2))));
    skillsToLearnNext.push(...missing.slice(Math.min(2, Math.floor(missing.length / 2))));
  } else {
    skillsToLearnNext.push(...missing);
  }

  const readinessPercent = Math.min(
    95,
    Math.max(
      12,
      Math.round((skillsYouHave.length / Math.max(1, career.requiredSkills.length)) * 100)
    )
  );

  const nextSteps = [];
  if (skillsToLearnNext[0]) {
    nextSteps.push(`Start with ${skillsToLearnNext[0]} as your primary weekly focus.`);
  }
  if (skillsToImprove[0]) {
    nextSteps.push(`Strengthen ${skillsToImprove[0]} through small hands-on exercises.`);
  }
  nextSteps.push(
    `Dedicate ${profile.hoursPerWeek || 10} hours/week across a ${profile.targetTimelineWeeks || 12}-week roadmap.`
  );

  return {
    careerTitle: career.title,
    readinessPercent,
    skillsYouHave,
    skillsToImprove,
    skillsToLearnNext,
    importanceExplanation: career.importanceSummary,
    recommendedNextSteps: nextSteps,
  };
}

/**
 * Deterministic rule-based personalized roadmap generator scaled to user's timeline & existing skills.
 */
export function generateFallbackRoadmap(profile, careerTitle) {
  const career = findCareerByTitle(careerTitle);
  const totalWeeks = Math.max(4, Number(profile.targetTimelineWeeks) || 12);
  const hoursPerWeek = Math.max(3, Number(profile.hoursPerWeek) || 10);
  const userSkills = new Set((profile.skills || []).map(normalizeSkill));

  const templates = career.defaultMilestones;
  const count = templates.length;
  const weeksPerStep = Math.max(1, Math.floor(totalWeeks / count));

  let cursorWeek = 1;
  const milestones = templates.map((tpl, index) => {
    const isLast = index === count - 1;
    const startWeek = cursorWeek;
    const endWeek = isLast
      ? totalWeeks
      : Math.min(totalWeeks, startWeek + weeksPerStep - 1);
    cursorWeek = Math.min(totalWeeks, endWeek + 1);

    const weekSpan = Math.max(1, endWeek - startWeek + 1);
    const weekRange =
      startWeek === endWeek ? `Week ${startWeek}` : `Week ${startWeek}–${endWeek}`;

    const alreadyHasCore = tpl.skillsCovered.every((s) =>
      userSkills.has(normalizeSkill(s))
    );

    const description = alreadyHasCore
      ? `${tpl.description} Since you already list ${tpl.skillsCovered.join(", ")}, move quickly through review and focus on applied mini-projects.`
      : tpl.description;

    return {
      id: `${career.id}-m-${index + 1}`,
      weekRange,
      topic: tpl.topic,
      description,
      estimatedHours: `${weekSpan * hoursPerWeek} hours`,
      skillsCovered: tpl.skillsCovered,
      tasks: tpl.tasks.map((taskTitle, tIdx) => ({
        id: `${career.id}-m-${index + 1}-t-${tIdx + 1}`,
        title: taskTitle,
        completed: false,
      })),
      resources: tpl.resources,
    };
  });

  const firstMilestone = milestones[0];
  return {
    careerTitle: career.title,
    timelineWeeks: totalWeeks,
    hoursPerWeek,
    summary: `A ${totalWeeks}-week ${career.title} roadmap paced at ${hoursPerWeek} hours/week, tailored for ${profile.experienceLevel || "your"} experience level.`,
    nextStepRecommendation: firstMilestone
      ? `Begin ${firstMilestone.weekRange} (${firstMilestone.topic}): ${firstMilestone.tasks[0]?.title || "review foundational concepts"}.`
      : `Explore your first milestone for ${career.title}.`,
    milestones,
  };
}
