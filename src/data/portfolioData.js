export const personalInfo = {
  name: "Sabari Abinaya K",
  shortName: "Sabari Abinaya",
  monogram: "SA.",
  title: "Artificial Intelligence & Data Science Student",
  roles: [
    "B.Tech – AI & Data Science Student",
    "Full-Stack Developer",
    "AI & Cloud Enthusiast",
  ],
  intro:
    "I am a passionate B.Tech 3rd-year Artificial Intelligence and Data Science student interested in Python, AI, and software development. I enjoy learning new technologies, developing innovative projects, and continuously improving my technical and problem-solving skills. I am always eager to explore new opportunities and grow professionally.",
  degree: "B.Tech – Artificial Intelligence and Data Science",
  college: "Kalaignarkarunanidhi Institute of Technology",
  yearOfStudy: "3rd Year (2024 – 2028)",
  cgpa: "8.1",
  location: "Coimbatore, Tamil Nadu",
  email: "sabariabinayakandhasamy@gmail.com",
  phone: "7603862358",
  photo: "/assets/profile/sabari-abinaya.jpg",
  resumeUrl: "/assets/resume/Sabari_Abinaya_K_Resume.pdf",
  availability: "Open to Internships & Collaborations",
};

export const socialLinks = [
  {
    name: "GitHub",
    handle: "Abinaya-1808",
    url: "https://github.com/Abinaya-1808",
    category: "dev",
  },
  {
    name: "LinkedIn",
    handle: "abinaya-k-421134376",
    url: "https://www.linkedin.com/in/abinaya-k-421134376",
    category: "social",
  },
  {
    name: "LeetCode",
    handle: "Abinaya_1808",
    url: "https://leetcode.com/u/Abinaya_1808",
    category: "coding",
  },
  {
    name: "CodeChef",
    handle: "abinaya_1808",
    url: "https://www.codechef.com/users/abinaya_1808",
    category: "coding",
  },
  {
    name: "Codeforces",
    handle: "abinayakandhasamy",
    url: "https://codeforces.com/profile/abinayakandhasamy",
    category: "coding",
  },
  {
    name: "Codolio",
    handle: "Abinaya_1808",
    url: "https://codolio.com/profile/Abinaya_1808",
    category: "coding",
  },
  {
    name: "Salesforce Trailhead",
    handle: "abinaya1808",
    url: "https://www.salesforce.com/trailblazer/abinaya1808",
    category: "cloud",
  },
];

export const education = [
  {
    degree: "B.Tech – Artificial Intelligence and Data Science",
    institution: "Kalaignarkarunanidhi Institute of Technology",
    location: "Coimbatore, Tamil Nadu",
    period: "2024 – 2028 (Expected)",
    status: "3rd Year",
    scoreLabel: "CGPA",
    scoreValue: "8.1",
    coursework: [
      "Data Structures & Algorithms",
      "DBMS",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
    ],
  },
  {
    degree: "Higher Secondary (12th / HSC) — State Board",
    institution: "Sundaravel Matriculation Higher Secondary School",
    period: "Completed March 2024",
    scoreLabel: "Score",
    scoreValue: "86.33% (518 / 600)",
  },
  {
    degree: "Secondary School (10th / SSLC) — State Board",
    institution: "Sundaravel Matriculation Higher Secondary School",
    period: "Completed May 2022",
    scoreLabel: "Score",
    scoreValue: "93.60% (468 / 500)",
  },
];

export const skillCategories = [
  {
    title: "Programming Languages",
    accent: "sky",
    items: ["Python", "Java", "C"],
  },
  {
    title: "Frontend Development",
    accent: "indigo",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Backend Development",
    accent: "emerald",
    items: ["Node.js", "Express.js", "Python", "Java", "REST APIs"],
  },
  {
    title: "AI & Machine Learning",
    accent: "violet",
    items: ["Machine Learning", "Deep Learning", "Generative AI"],
  },
  {
    title: "Database Technologies",
    accent: "amber",
    items: ["MySQL", "MongoDB"],
  },
  {
    title: "Cloud & Core CS",
    accent: "cyan",
    items: ["AWS", "Data Structures & Algorithms"],
  },
  {
    title: "Tools & Platforms",
    accent: "rose",
    items: ["Git", "GitHub", "VS Code", "Postman", "Salesforce"],
  },
  {
    title: "Soft Skills & Languages",
    accent: "teal",
    items: [
      "Problem Solving",
      "Team Collaboration",
      "Communication",
      "English",
      "Tamil",
    ],
  },
];

export const projects = [
  {
    id: "campus-complaint-system",
    title: "Campus Complaint Management System",
    badge: "Full-Stack Web App",
    summary:
      "A centralized web-based platform where students can submit and track campus issues digitally while administrators manage, prioritize, and resolve complaints with real-time notifications and analytics.",
    problemSolved:
      "Replaces manual campus complaint handling with transparent digital tracking, unique complaint IDs, status updates, and role-based student/admin dashboards.",
    features: [
      "Student & Admin JWT Authentication",
      "Unique Complaint ID Generation & Status Tracking",
      "Category & Priority Filtering + Search",
      "Admin Analytics Dashboard (Donut & Category Charts)",
      "Real-Time Admin Responses & Notifications",
    ],
    role: [
      "Designed and built the complete full-stack web application",
      "Developed dedicated Student and Admin interfaces",
      "Implemented complaint submission, tracking, and REST APIs",
      "Integrated MongoDB Atlas with Mongoose and deployed on Vercel & Render",
    ],
    outcomes: [
      "Simplifies campus issue reporting and eliminates manual paperwork",
      "Improves transparency and communication between students and admins",
    ],
    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "JWT",
      "REST APIs",
      "Vercel",
      "Render",
    ],
    liveUrl: "https://campus-complaint-system-frontend.vercel.app/",
    githubUrl: "https://github.com/Abinaya-1808/campus-complaint-system",
    coverImage: "/assets/projects/campus-complaint/00-cover.jpg",
    screenshots: [
      {
        src: "/assets/projects/campus-complaint/01-hero.jpg",
        caption: "Landing Page & Complaint Tracking Hero",
      },
      {
        src: "/assets/projects/campus-complaint/02-how-it-works.png",
        caption: "3-Step Process — Submit, Track, Resolve",
      },
      {
        src: "/assets/projects/campus-complaint/03-categories.png",
        caption: "Campus Complaint Categories",
      },
      {
        src: "/assets/projects/campus-complaint/04-student-login.png",
        caption: "Role-Based Login Screen",
      },
      {
        src: "/assets/projects/campus-complaint/05-student-dashboard.png",
        caption: "Student Dashboard & Overview Metrics",
      },
      {
        src: "/assets/projects/campus-complaint/06-quick-actions.png",
        caption: "Quick Actions & Recent Activity Feed",
      },
      {
        src: "/assets/projects/campus-complaint/07-notifications.png",
        caption: "Student Notifications Panel",
      },
      {
        src: "/assets/projects/campus-complaint/08-admin-login.png",
        caption: "Campus Administrator Login",
      },
      {
        src: "/assets/projects/campus-complaint/09-admin-analytics.png",
        caption: "Admin Visual Analytics & Resolution Rate",
      },
      {
        src: "/assets/projects/campus-complaint/10-admin-recent.png",
        caption: "Priority Overview & Recent Complaints Management",
      },
    ],
  },
  {
    id: "focusflow",
    title: "FocusFlow – Smart Study Productivity Tracker",
    badge: "MERN Productivity Suite",
    summary:
      "A smart study productivity web application combining customizable Pomodoro focus timers, priority-based CRUD task management, and daily/weekly/monthly productivity analytics.",
    problemSolved:
      "Helps students overcome distractions, poor time management, and inconsistent study habits through structured sprint loops and visual progress tracking.",
    features: [
      "Customizable Pomodoro Timer with Auto Focus/Break Transitions",
      "Target Task Binding directly to Focus Sprints",
      "Full CRUD Task Manager with Priority & Status Filters",
      "Daily, Weekly & Monthly Productivity Analytics Dashboard",
      "User Profile, Study Milestones & System Appearance Settings",
    ],
    role: [
      "Developed the React.js frontend workspace and interactive timer SVG",
      "Implemented task CRUD operations, priority filtering, and search",
      "Built backend APIs, JWT authentication, and MongoDB Atlas integration",
      "Created study analytics views and deployed the live app on Netlify",
    ],
    outcomes: [
      "Helps students build consistent, measurable deep-study habits",
      "Provides clear visibility into focus hours and task completion ratios",
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT",
      "Axios",
      "Netlify",
    ],
    liveUrl: "https://dapper-gnome-b5343a.netlify.app",
    githubUrl: "https://github.com/Abinaya-1808/focusflow",
    screenshots: [
      {
        src: "/assets/projects/focusflow/01-hero.png",
        caption: "FocusFlow Landing Page",
      },
      {
        src: "/assets/projects/focusflow/02-features.png",
        caption: "Core Feature Overview",
      },
      {
        src: "/assets/projects/focusflow/03-how-it-works.png",
        caption: "4-Step Study Loop Workflow",
      },
      {
        src: "/assets/projects/focusflow/04-testimonials.png",
        caption: "Learner Testimonials Section",
      },
      {
        src: "/assets/projects/focusflow/05-faq.png",
        caption: "Interactive FAQ Accordion",
      },
      {
        src: "/assets/projects/focusflow/06-pomodoro-timer.png",
        caption: "Study Workspace — Pomodoro Timer & Task Binding",
      },
      {
        src: "/assets/projects/focusflow/07-task-manager.png",
        caption: "Task Manager with Search, Priority & Status Filters",
      },
      {
        src: "/assets/projects/focusflow/08-profile.png",
        caption: "User Profile, Focus Milestones & Badges",
      },
      {
        src: "/assets/projects/focusflow/09-settings.png",
        caption: "System Settings & Interval Customization",
      },
      {
        src: "/assets/projects/focusflow/10-dashboard.jpg",
        caption: "Dashboard & Weekly Focus Analytics",
      },
    ],
  },
  {
    id: "ai-debugging-mentor",
    title: "AI Debugging Mentor – Intelligent Code Error Detection & Guidance",
    badge: "Group Project • Generative AI",
    summary:
      "An AI-powered coding assistant built to help beginner and intermediate programmers detect syntax, runtime, and logical errors while explaining why they occur with step-by-step hints instead of just handing over answers.",
    problemSolved:
      "Bridges the learning gap for new programmers by providing educational error explanations, progressive hints, and before/after code comparisons.",
    features: [
      "Syntax, Runtime & Logical Error Detection",
      "AI-Powered Error Explanations (What, Where & Why)",
      "Progressive Hint System & Step-by-Step Debugging Guidance",
      "Automatic Code Correction with Before/After Diff",
      "Interactive Monaco Editor, AI Chat Assistant & Recharts Learning Analytics",
    ],
    role: [
      "Contributed to developing the AI debugging platform in a collaborative team",
      "Worked on code analysis and error detection workflows",
      "Contributed to AI-based debugging explanations and user experience",
    ],
    outcomes: [
      "Helps beginners understand root causes behind programming errors",
      "Encourages independent problem-solving through progressive guidance",
    ],
    techStack: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Monaco Editor",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Google Gemini AI",
      "OpenAI",
      "JWT",
      "BcryptJS",
      "Recharts",
      "Axios",
    ],
    githubUrl: "https://github.com/Indhusree20/AI-Debugging-Mentor",
    screenshots: [],
  },
];

export const internships = [
  {
    role: "Cloud Computing Intern",
    company: "Nxtlogic Software Solutions",
    location: "Coimbatore, India",
    mode: "Onsite",
    duration: "18/05/2026 – 18/06/2026",
    projectHighlight: "Cloud-Based Pomodoro Study Tracker (FocusFlow)",
    linkedProjectId: "focusflow",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "Axios"],
    bullets: [
      "Completed onsite Cloud Computing internship training, applying cloud-backed architecture to build and deploy FocusFlow (featured in Projects above).",
      "Engineered cloud database connectivity with MongoDB Atlas, JWT-authenticated REST APIs, and cross-device study analytics.",
    ],
    certificateImage: "/assets/certificates/nxtlogic-internship.jpg",
    certificateLabel: "Certificate of Merit — Cloud Computing Internship",
  },
];

export const hackathons = [
  {
    title: "Buildathon 2026",
    organizer: "Kalaignarkarunanidhi Institute of Technology, Coimbatore",
    date: "19 September 2026",
    rounds: [
      {
        label: "Round 1",
        project: "Jarvis Education Portal",
        githubUrl: "https://github.com/Abinaya-1808/jarvis-education-portal",
      },
      {
        label: "Final Round",
        project: "ThreatLens",
        githubUrl: "https://github.com/Abinaya-1808/ThreatLens",
      },
    ],
  },
  {
    title: "HackSpora 2k25 (National Level 24-Hour Hackathon)",
    organizer: "Karpagam Academy of Higher Education, Coimbatore",
    date: "12 & 13 September 2025",
    certificateImage: "/assets/certificates/hackspora-2k25.jpg",
    certificateLabel: "Certificate of Participation",
  },
];

export const salesforceProfile = {
  rank: "Mountaineer",
  badges: "89",
  points: "25,900",
  superbadgesCount: "2",
  agentblazer: "Agentblazer Innovator 2025",
  nextGoal: "Working toward Agentblazer Legend '25",
  profileUrl: "https://www.salesforce.com/trailblazer/abinaya1808",
  superbadges: [
    {
      name: "Superbadge: Agentforce Service",
      completed: "December 11, 2025",
    },
    {
      name: "Superbadge: Prompt Builder Templates",
      completed: "December 7, 2025",
    },
  ],
  screenshots: [
    {
      src: "/assets/certificates/salesforce-progress.jpg",
      caption: "Trailhead Progress — 89 Badges, 25,900 Points, 2 Superbadges",
    },
    {
      src: "/assets/certificates/salesforce-superbadges.jpg",
      caption: "Superbadges — Agentforce Service & Prompt Builder Templates",
    },
    {
      src: "/assets/certificates/salesforce-agentblazer.jpg",
      caption: "Agentblazer Status — Innovator 2025",
    },
  ],
};

export const leadershipAndCodingBadges = [
  {
    title: "ICPC Asia West Amritapuri Regional 2026 — Campus Ambassador",
    subtitle: "Represented KIT Coimbatore as Campus Ambassador",
    date: "September 2026",
  },
  {
    title: "LeetCode 50 Days Badge 2026",
    subtitle: "Solving Problems 50+ Days in 2026 (@Abinaya_1808)",
    date: "2026",
    image: "/assets/certificates/leetcode-50-days-2026.jpg",
  },
];

export const certificateCategories = [
  "All",
  "AWS & Cloud",
  "AI & Data",
  "NPTEL & Coding",
  "Cisco",
  "MongoDB",
  "Skill India",
  "Competitions",
];

export const certificates = [
  // NPTEL
  {
    id: "nptel-java",
    title: "Programming in Java (Elite + Silver — 79%)",
    issuer: "IIT Kharagpur / SWAYAM (NPTEL)",
    date: "Jan–Apr 2026",
    certId: "NPTEL26CS36S1150500620",
    category: "NPTEL & Coding",
    image: "/assets/certificates/nptel-java.jpg",
  },

  // AWS
  {
    id: "aws-saa",
    title: "Official Practice Exam: AWS Certified Solutions Architect – Associate (SAA-C03)",
    issuer: "AWS Training & Certification",
    date: "04 Nov 2026",
    category: "AWS & Cloud",
    image: "/assets/certificates/aws-solutions-architect-associate.jpg",
    pdfUrl: "/assets/certificates/pdfs/aws-solutions-architect-associate.pdf",
  },
  {
    id: "aws-ai-practitioner",
    title: "Official Practice Exam: AWS Certified AI Practitioner (AIF-C01)",
    issuer: "AWS Training & Certification",
    date: "04 Nov 2026",
    category: "AWS & Cloud",
    image: "/assets/certificates/aws-ai-practitioner.jpg",
    pdfUrl: "/assets/certificates/pdfs/aws-ai-practitioner.pdf",
  },
  {
    id: "aws-cloud-practitioner",
    title: "Official Practice Exam: AWS Certified Cloud Practitioner (CLF-C02)",
    issuer: "AWS Training & Certification",
    date: "04 Nov 2026",
    category: "AWS & Cloud",
    image: "/assets/certificates/aws-cloud-practitioner.jpg",
    pdfUrl: "/assets/certificates/pdfs/aws-cloud-practitioner.pdf",
  },

  // IBM & Coursera & Infosys
  {
    id: "infosys-ai",
    title: "Artificial Intelligence Foundation Certification",
    issuer: "Infosys Springboard",
    date: "03 Feb 2026",
    category: "AI & Data",
    image: "/assets/certificates/infosys-ai-foundation.jpg",
  },
  {
    id: "ibm-ai-v2",
    title: "Artificial Intelligence Essentials V2",
    issuer: "IBM / Coursera",
    date: "21 May 2025",
    verifyUrl: "https://www.credly.com/badges/229823fc-22e7-4c76-b2b5-792cb0e18b4f",
    category: "AI & Data",
    image: "/assets/certificates/ibm-ai-essentials-v2.jpg",
  },
  {
    id: "ibm-intro-ai",
    title: "Introduction to Artificial Intelligence (AI)",
    issuer: "IBM / Coursera",
    date: "26 May 2025",
    verifyUrl: "https://coursera.org/verify/KUHRF57GGLCR",
    category: "AI & Data",
    image: "/assets/certificates/ibm-intro-to-ai.jpg",
  },
  {
    id: "upenn-ai",
    title: "Artificial Intelligence Essentials",
    issuer: "University of Pennsylvania / Coursera",
    date: "26 May 2025",
    verifyUrl: "https://coursera.org/verify/KYYV3PCT989W",
    category: "AI & Data",
    image: "/assets/certificates/coursera-upenn-ai-essentials.jpg",
  },
  {
    id: "coursera-html",
    title: "Introduction to HTML",
    issuer: "Coursera Project Network",
    date: "26 May 2025",
    verifyUrl: "https://coursera.org/verify/IVP2ZN6FP6RG",
    category: "NPTEL & Coding",
    image: "/assets/certificates/coursera-intro-html.jpg",
  },

  // MongoDB & Simplilearn
  {
    id: "mongodb-rag",
    title: "RAG with MongoDB",
    issuer: "MongoDB, Inc.",
    date: "07 Jul 2026",
    certId: "MDBkyfhimjqnj",
    category: "MongoDB",
    image: "/assets/certificates/mongodb-rag.jpg",
  },
  {
    id: "mongodb-vector",
    title: "Vector Search Fundamentals",
    issuer: "MongoDB, Inc.",
    date: "07 Jul 2026",
    certId: "MDBtnja2axlrf",
    category: "MongoDB",
    image: "/assets/certificates/mongodb-vector-search.jpg",
  },
  {
    id: "mongodb-agents",
    title: "AI Agents with MongoDB",
    issuer: "MongoDB, Inc.",
    date: "07 Jul 2026",
    certId: "MDBidm366cprk",
    category: "MongoDB",
    image: "/assets/certificates/mongodb-ai-agents.jpg",
  },
  {
    id: "mongodb-strategy",
    title: "AI Data Strategy with MongoDB",
    issuer: "MongoDB, Inc.",
    date: "07 Jul 2026",
    certId: "MDBss86424hjb",
    category: "MongoDB",
    image: "/assets/certificates/mongodb-ai-data-strategy.jpg",
  },
  {
    id: "mongodb-basics",
    title: "MongoDB Basics for Students",
    issuer: "MongoDB, Inc.",
    date: "07 Jul 2026",
    certId: "MDB1nnmefyplf",
    category: "MongoDB",
    image: "/assets/certificates/mongodb-basics-students.jpg",
  },
  {
    id: "simplilearn-mongodb",
    title: "Introduction to MongoDB",
    issuer: "Simplilearn SkillUP",
    date: "06 Jan 2026",
    certId: "9686090",
    category: "MongoDB",
    image: "/assets/certificates/simplilearn-mongodb.jpg",
  },

  // Cisco Networking Academy (11)
  {
    id: "cisco-data-analytics",
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    date: "14 Nov 2026",
    certId: "cb764344-b51e-4643-848f-24f9940bc41d",
    category: "Cisco",
    image: "/assets/certificates/cisco-data-analytics-essentials.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-data-analytics-essentials.pdf",
  },
  {
    id: "cisco-exploring-pt",
    title: "Exploring Networking with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "03 Nov 2026",
    certId: "6d84d110-64bf-4539-bde0-911f4c15196a",
    category: "Cisco",
    image: "/assets/certificates/cisco-exploring-networking-packet-tracer.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-exploring-networking-packet-tracer.pdf",
  },
  {
    id: "cisco-iot",
    title: "Introduction to IoT and Digital Transformation",
    issuer: "Cisco Networking Academy",
    date: "09 Sep 2026",
    certId: "328ae77f-383b-4cf5-98f6-4dd394ecdf2f",
    category: "Cisco",
    image: "/assets/certificates/cisco-intro-iot.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-intro-iot.pdf",
  },
  {
    id: "cisco-getting-started-pt",
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "14 Jul 2026",
    certId: "0c28b446-82b7-4240-80df-a8c6c506196f",
    category: "Cisco",
    image: "/assets/certificates/cisco-getting-started-packet-tracer.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-getting-started-packet-tracer.pdf",
  },
  {
    id: "cisco-js-1",
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy & JS Institute",
    date: "09 Jul 2026",
    certId: "5bcb0771-22de-42da-8265-73152060bcc2",
    category: "Cisco",
    image: "/assets/certificates/cisco-javascript-essentials-1.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-javascript-essentials-1.pdf",
  },
  {
    id: "cisco-py-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy & Python Institute",
    date: "09 Jul 2026",
    certId: "c054c5a9-cf3a-4b42-ac6c-029a9713a3a8",
    category: "Cisco",
    image: "/assets/certificates/cisco-python-essentials-1.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-python-essentials-1.pdf",
  },
  {
    id: "cisco-networking-basics",
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "12 Jun 2026",
    certId: "07a75e85-9bf0-4e06-98c2-85ac089b830d",
    category: "Cisco",
    image: "/assets/certificates/cisco-networking-basics.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-networking-basics.pdf",
  },
  {
    id: "cisco-apply-ai",
    title: "Apply AI: Analyze Customer Reviews",
    issuer: "Cisco Networking Academy",
    date: "04 Jun 2026",
    certId: "ee758f3a-2aab-4f5e-a36e-c77c79e18223",
    category: "Cisco",
    image: "/assets/certificates/cisco-apply-ai-customer-reviews.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-apply-ai-customer-reviews.pdf",
  },
  {
    id: "cisco-py-2",
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy & Python Institute",
    date: "06 Feb 2026",
    category: "Cisco",
    image: "/assets/certificates/cisco-python-essentials-2.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-python-essentials-2.pdf",
  },
  {
    id: "cisco-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "06 Feb 2026",
    category: "Cisco",
    image: "/assets/certificates/cisco-intro-cybersecurity.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-intro-cybersecurity.pdf",
  },
  {
    id: "cisco-os",
    title: "Operating Systems Basics",
    issuer: "Cisco Networking Academy",
    date: "18 Jan 2026",
    category: "Cisco",
    image: "/assets/certificates/cisco-os-basics.jpg",
    pdfUrl: "/assets/certificates/pdfs/cisco-os-basics.pdf",
  },

  // Skill India (6)
  {
    id: "skillindia-cybersecurity",
    title: "Cybersecurity (10 Hours)",
    issuer: "Tech Mahindra Foundation • Skill India Digital Hub",
    date: "01 Sep 2026",
    category: "Skill India",
    image: "/assets/certificates/skillindia-cybersecurity.jpg",
    pdfUrl: "/assets/certificates/pdfs/skillindia-cybersecurity.pdf",
  },
  {
    id: "skillindia-ai-data",
    title: "AI - Data Engineering Analyst",
    issuer: "NASSCOM (IT-ITeS SSC) • Skill India Digital Hub",
    date: "21 Aug 2026",
    category: "Skill India",
    image: "/assets/certificates/skillindia-ai-data-engineering.jpg",
  },
  {
    id: "skillindia-net-sec",
    title: "Network Security Engineer",
    issuer: "NASSCOM (IT-ITeS SSC) • Skill India Digital Hub",
    date: "21 Aug 2026",
    category: "Skill India",
    image: "/assets/certificates/skillindia-network-security.jpg",
  },
  {
    id: "skillindia-info-sec",
    title: "Information Security Analyst",
    issuer: "NASSCOM (IT-ITeS SSC) • Skill India Digital Hub",
    date: "21 Aug 2026",
    category: "Skill India",
    image: "/assets/certificates/skillindia-info-security.jpg",
  },
  {
    id: "skillindia-iot-sec",
    title: "IoT Security Analyst",
    issuer: "NASSCOM (IT-ITeS SSC) • Skill India Digital Hub",
    date: "21 Aug 2026",
    category: "Skill India",
    image: "/assets/certificates/skillindia-iot-security.jpg",
  },
  {
    id: "skillindia-forensic",
    title: "IT Forensic Analyst",
    issuer: "NASSCOM (IT-ITeS SSC) • Skill India Digital Hub",
    date: "21 Aug 2026",
    category: "Skill India",
    image: "/assets/certificates/skillindia-it-forensic.jpg",
  },

  // E-Box & Competitions
  {
    id: "ebox-c",
    title: "From Syntax to Solutions: C Programming Bootcamp",
    issuer: "E-Box (Amphisoft)",
    date: "Nov 2024",
    category: "NPTEL & Coding",
    image: "/assets/certificates/ebox-c-bootcamp.jpg",
  },
  {
    id: "iitm-shaastra",
    title: "Reverse Coding X — Shaastra 2026",
    issuer: "IIT Madras (via Unstop)",
    date: "2026",
    category: "Competitions",
    image: "/assets/certificates/iitm-shaastra-reverse-coding.jpg",
  },
  {
    id: "iste-level-3",
    title: "National Level Srinivasa Ramanujan Mathematical Competitions — Level 3 (National)",
    issuer: "ISTE Tamilnadu Section",
    date: "21–22 Feb 2026",
    category: "Competitions",
    image: "/assets/certificates/iste-ramanujan-level3.jpg",
  },
  {
    id: "iste-level-2",
    title: "National Level Srinivasa Ramanujan Mathematical Competitions — Level 2 (State)",
    issuer: "ISTE Tamilnadu Section",
    date: "14–15 Feb 2026",
    category: "Competitions",
    image: "/assets/certificates/iste-ramanujan-level2.jpg",
  },
  {
    id: "iste-level-1",
    title: "National Level Srinivasa Ramanujan Mathematical Competitions — Level 1 (Chapter)",
    issuer: "ISTE Tamilnadu Section",
    date: "24–25 Jan 2026",
    category: "Competitions",
    image: "/assets/certificates/iste-ramanujan-level1.jpg",
  },
];

