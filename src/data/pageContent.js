// ==============================================================================
// DEDICATED SUB-PAGES CONTENT & RÉSUMÉ SOURCE OF TRUTH
// For new pages, verified résumé facts override conflicting src/data/ values.
// Do NOT alter existing src/data/ files relied upon by the home page.
// ==============================================================================

const base = import.meta.env.BASE_URL || "/";
export const RESUME_PDF_URL = `${base}assets/resume/Devakumar-A_Resume_Portfolio.pdf`;

export const SITE_LINKS = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Research", to: "/research" },
  { label: "Journey", to: "/journey" },
  { label: "Contact", to: "/inquiry" },
];

export const RESUME_IDENTITY = {
  name: "Devakumar A",
  roleLine: "Software Engineer / Full Stack Developer roles | Puducherry, India",
  location: "Puducherry, India",
  email: "devak9391@gmail.com",
  github: "https://github.com/Devakumar-A",
  githubLabel: "github.com/Devakumar-A",
  linkedin: "https://www.linkedin.com/in/devakumar-a-129561305",
  linkedinLabel: "linkedin.com/in/devakumar-a-129561305",
  orcid: "https://orcid.org/0009-0003-8934-6744",
  orcidId: "0009-0003-8934-6744",
  summary:
    "Computer Science Engineering graduate with full-stack development experience across three internships, applied AI/ML project work and a research publication. Seeking Software Engineer / Full Stack Developer roles.",
};

export const ROUTE_META = {
  home: {
    title: "Devakumar A | AI Developer, Deep Learning Researcher & Full-Stack Web Engineer",
    description:
      "Portfolio of Devakumar A — Computer Science Engineering graduate, Full-Stack Developer, and Deep Learning researcher from Puducherry, India.",
  },
  projects: {
    title: "Projects | Devakumar A",
    description:
      "Full-stack and AI/ML systems built by Devakumar A, from problem statement to working solution.",
  },
  projectDetail: {
    title: "Project Case Study | Devakumar A",
    description:
      "Engineering problem, solution, architecture, results, and repository links.",
  },
  research: {
    title: "Research | Devakumar A",
    description:
      "EEG-based communication for paralyzed patients — multi-task brain-computer interface research publication and ongoing gaze work.",
  },
  journey: {
    title: "Journey — Experience & Education | Devakumar A",
    description:
      "Internships, virtual job simulation, Mathoria leadership, education, skills, certifications, and achievements of Devakumar A.",
  },
  inquiry: {
    title: "Contact | Devakumar A",
    description:
      "Contact Devakumar A for Software Engineer and Full Stack Developer roles.",
  },
  notFound: {
    title: "Page Not Found | Devakumar A",
    description: "The requested portfolio page could not be found.",
  },
};

export const PAGE_COPY = {
  projects: {
    label: "Projects",
    title: "Projects built to solve real problems",
    intro: "Full-stack and AI/ML systems, from the problem to the working solution.",
    cta: {
      heading: "Interested in my engineering work?",
      text: "Discuss a role or project",
      to: "/inquiry",
    },
  },
  research: {
    label: "Research",
    title: "EEG-based communication for paralyzed patients",
    intro:
      "A multi-task brain-computer interface for intent detection, emotion recognition and pain severity classification.",
    cta: {
      heading: "Exploring applied AI or neural signal systems?",
      text: "Discuss research collaboration",
      to: "/inquiry",
    },
  },
  journey: {
    label: "Journey",
    title: "Experience and education",
    intro: "Where I have worked, led and learned.",
    cta: {
      heading: "Want a concise copy for your hiring team?",
      text: "Download résumé",
      href: RESUME_PDF_URL,
      download: true,
    },
  },
  inquiry: {
    label: "Contact",
    title: "Let's work together",
    intro: "I am seeking Software Engineer and Full Stack Developer roles. Send me a message.",
  },
};

// Priority order for /projects:
// Tier 1 Featured (4): EEG Communication Aid, AquaCommandAI, Resume Relevance Check, MovieVerse AI
// Tier 2 Core Case Studies (3): QuantPulse, LinguaAssist, Mathoria Portal
// Exact ID mapping between projects.js (DK-01..DK-18) and portfolioData.js (projectsList)
export const FEATURED_PROJECT_SLUGS = ["eeg", "aquacommand", "resume-relevance-check", "movieverse"];
export const CORE_PROJECT_SLUGS = ["quantpulse", "linguaassist", "mathoria-portal"];
export const CASE_STUDY_SLUGS = [...FEATURED_PROJECT_SLUGS, ...CORE_PROJECT_SLUGS];

export const CASE_STUDY_MAP = {
  eeg: {
    slug: "eeg",
    dkId: "eeg",
    portfolioId: "neurosense",
    title: "EEG Communication Aid",
    subtitle: "Multi-task brain-computer interface for paralyzed patients",
    category: "Research · Published",
    tech: ["Python", "TensorFlow", "Keras", "EEGNet", "MNE-Python", "NumPy", "Pandas", "Scikit-learn"],
    summaryMetric: "89% overall accuracy; 86–92% across three tasks",
    github: "https://github.com/Devakumar-A/EEG-Communication-Aid",
    paperUrl: "https://doi.org/10.25258/ijddt.16.58s.21",
  },
  aquacommand: {
    slug: "aquacommand",
    dkId: "aqua",
    portfolioId: "aquacommand",
    title: "AquaCommandAI",
    subtitle: "Water resource intelligence platform",
    category: "Full-Stack · AI Platform",
    tech: ["React.js", "FastAPI", "Python", "Scikit-learn", "PostgreSQL", "Pandas", "NumPy"],
    summaryMetric: "Four ML models with analytics dashboards",
    github: "https://github.com/Devakumar-A/AquaCommandAI",
  },
  "resume-relevance-check": {
    slug: "resume-relevance-check",
    dkId: "resume",
    portfolioId: "resume-screener",
    title: "Automated Resume Relevance Check",
    subtitle: "Semantic resume screening and candidate evaluation",
    category: "NLP · Recruitment",
    tech: ["Python", "Sentence Transformers", "Hugging Face", "Streamlit", "Scikit-learn", "SQLite"],
    summaryMetric: "Student and HR dashboards; PDF and DOCX parsing",
    github: "https://github.com/Devakumar-A/Automated-Resume-Relevance-Check-System",
  },
  movieverse: {
    slug: "movieverse",
    dkId: "movieverse",
    portfolioId: "movieverse",
    title: "MovieVerse AI",
    subtitle: "Multi-modal genre classification and recommendation",
    category: "Multi-Modal AI",
    tech: ["Python", "TensorFlow", "BERT", "OpenCV", "ResNet50", "Streamlit", "SQLite"],
    summaryMetric: "Multi-modal genre classification and recommendation",
    github: "https://github.com/Devakumar-A/MovieVerse-AI-Multimodal-Genre-Classification",
  },
  quantpulse: {
    slug: "quantpulse",
    dkId: "quantpulse",
    portfolioId: "quantpulse",
    title: "QuantPulse",
    subtitle: "Stock forecasting with LSTM and regression",
    category: "Time-Series · Forecasting",
    tech: ["Python", "Flask", "TensorFlow", "Keras", "LSTM", "Scikit-learn", "Chart.js"],
    summaryMetric: "60-day LSTM compared against Linear Regression",
    github: "https://github.com/Devakumar-A/stock_market_prediction",
  },
  linguaassist: {
    slug: "linguaassist",
    dkId: "nagish",
    portfolioId: "nagish",
    title: "LinguaAssist",
    subtitle: "Accessible speech-to-text and text-to-speech Android app",
    category: "Android · Accessibility",
    tech: ["Android Studio", "Java", "Google Cloud Speech APIs", "Firebase"],
    summaryMetric: "Built for Smart India Hackathon 2024 (PS #1717)",
    github: "https://github.com/Devakumar-A/LinguaAssist",
  },
  "mathoria-portal": {
    slug: "mathoria-portal",
    dkId: "mathoria",
    portfolioId: "mathoria",
    title: "Mathoria Portal",
    subtitle: "Club management web platform",
    category: "Web · Club Platform",
    tech: ["HTML5", "CSS3", "JavaScript", "Firebase"],
    summaryMetric: "600+ active student members supported",
    github: "https://github.com/Devakumar-A/Mathoria-Mathematics-Club-Portal",
  },
};

export const RESEARCH_FACTS = {
  citation:
    'R. G. Suresh Kumar, Devakumar A, Roney Varughese Joseph, Sivasubramanian J. "Deep Learning-Based EEG Communication Aid for Paralyzed Patients." International Journal of Drug Delivery Technology, Vol. 16, Issue 58s, 2026, pp. 235–241. DOI: 10.25258/ijddt.16.58s.21',
  role: "Contributing Author",
  doi: "10.25258/ijddt.16.58s.21",
  doiUrl: "https://doi.org/10.25258/ijddt.16.58s.21",
  github: "https://github.com/Devakumar-A/EEG-Communication-Aid",
};

export const JOURNEY_FACTS = {
  internships: [
    {
      role: "Web Framework Intern",
      company: "Twilight IT Solution Pvt. Ltd.",
      location: "Puducherry",
      duration: "Aug 2025",
      highlights: [
        "Built responsive web pages in HTML, CSS, and JavaScript.",
        "Developed reusable UI components using React.js.",
      ],
    },
    {
      role: "Backend Development Intern",
      company: "Askan Technologies",
      location: "Puducherry",
      duration: "Jul 2025",
      highlights: [
        "Developed server-side functionality with Node.js and MongoDB.",
        "Tested and validated REST APIs using Postman.",
      ],
    },
    {
      role: "Front-End Development Intern",
      company: "Cognifyz Technologies",
      location: "Remote",
      duration: "Feb – Mar 2025",
      highlights: [
        "Created responsive user interfaces with HTML, CSS, JavaScript, and Bootstrap.",
        "Iterated on UI implementation through structured design feedback cycles.",
      ],
    },
  ],
  simulation: {
    role: "Software Engineering Job Simulation",
    organization: "JPMorgan Chase & Co.",
    label: "Virtual job simulation, not employment",
    duration: "Jul – Aug 2024",
  },
  leadership: {
    role: "President",
    organization: "Mathoria Mathematics Club, RGCET",
    highlights: [
      "Led technical events and academic workshops for student cohorts.",
      "Mentored peers in algorithmic thinking and foundational programming.",
      "Designed and built the club's digital management portal.",
    ],
  },
  education: [
    {
      degree: "B.Tech, Computer Science and Engineering",
      institution: "Rajiv Gandhi College of Engineering and Technology",
      duration: "2022 – 2026",
      score: "CGPA 7.63",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Amalorpavam Higher Secondary School",
      duration: "2022",
      score: "82.8%",
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Amalorpavam Higher Secondary School",
      duration: "2020",
      score: "78.2%",
    },
  ],
  skills: [
    {
      group: "Languages",
      items: ["Python", "C", "C++", "HTML", "CSS", "JavaScript"],
    },
    {
      group: "AI / ML",
      items: ["NumPy", "Pandas", "Scikit-learn"],
    },
    {
      group: "Tools",
      items: ["Git", "GitHub", "Android Studio", "Firebase"],
    },
    {
      group: "Databases",
      items: ["MySQL", "PostgreSQL"],
    },
    {
      group: "Soft Skills",
      items: [
        "Time management",
        "Leadership",
        "Teamwork",
        "Communication",
        "Problem solving",
      ],
    },
  ],
  certificationsFeatured: [
    {
      title: "Deep Learning",
      issuer: "NPTEL IIT Ropar",
      detail: "Elite + Gold · Top 1% · 93%",
    },
    {
      title: "Python for Data Science",
      issuer: "NPTEL",
      detail: "Elite + Silver · 81%",
    },
  ],
  certificationsList: [
    {
      title: "OCI 2025: AI Foundations Associate; Generative AI Professional; Data Science Professional",
      issuer: "Oracle",
    },
    {
      title: "Google Data Analytics",
      issuer: "Coursera",
    },
    {
      title: "SQL, PostgreSQL",
      issuer: "IBM",
    },
    {
      title: "C++ Programming and Drupal",
      issuer: "IIT Bombay",
    },
    {
      title: "Career Essentials in Software Development",
      issuer: "Microsoft",
    },
    {
      title: "Introduction to Data Science; Python Basics; Ethical Hacking: Cloud Computing Concepts",
      issuer: "Infosys Springboard",
    },
    {
      title: "Data Analytics",
      issuer: "Novitech",
    },
    {
      title: "Intro to Front-End Development; Website UI/UX Designing Using ChatGPT",
      issuer: "Simplilearn",
    },
    {
      title: "Excel for Beginners",
      issuer: "Great Learning",
    },
  ],
  hackathons: [
    "Smart India Hackathon 2025",
    "Smart India Hackathon 2024",
    "TATA Elxsi Innovation Challenge 2024",
    "GDG On Campus Solution Challenge 2025",
    "TECHFEST 2025",
    "L'Oréal Sustainability Challenge 2025",
  ],
  otherAchievements: [
    "Trinity College London Drumkit — Grades 1 and 2",
  ],
};
