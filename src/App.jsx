import { useEffect, useState } from "react";
import AboutEducation from "./components/AboutEducation";
import Contact from "./components/Contact";
import Credentials from "./components/Credentials";
import ExperienceHackathons from "./components/ExperienceHackathons";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import NotFound from "./components/NotFound";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

const SECTION_META = {
  home: {
    title: "Sabari Abinaya K | AI & Data Science • Full-Stack Developer",
    description:
      "Portfolio of Sabari Abinaya K — B.Tech Artificial Intelligence and Data Science student at KIT Coimbatore, Full-Stack Developer, and AI & Cloud enthusiast.",
  },
  about: {
    title: "About & Education | Sabari Abinaya K",
    description:
      "Academic background, B.Tech AI & Data Science coursework, CGPA 8.1, strengths, and languages of Sabari Abinaya K.",
  },
  skills: {
    title: "Skills & Technologies | Sabari Abinaya K",
    description:
      "Programming languages, MERN stack, Python, Java, AI/ML, Generative AI, MySQL, MongoDB, AWS, and DSA skills.",
  },
  projects: {
    title: "Projects | Sabari Abinaya K",
    description:
      "Featured full-stack and AI projects including Campus Complaint Management System, FocusFlow, and AI Debugging Mentor.",
  },
  experience: {
    title: "Internship & Hackathons | Sabari Abinaya K",
    description:
      "Cloud Computing internship at Nxtlogic Software Solutions and hackathons including Buildathon 2026 and HackSpora 2k25.",
  },
  certifications: {
    title: "Certificates & Badges | Sabari Abinaya K",
    description:
      "Verified certifications from NPTEL, AWS, Infosys, Simplilearn, Cisco, Skill India, and Salesforce Trailhead.",
  },
  contact: {
    title: "Contact | Sabari Abinaya K",
    description:
      "Get in touch with Sabari Abinaya K via email, phone, or social coding profiles.",
  },
};

const SECTION_IDS = Object.keys(SECTION_META);

function checkIsNotFound() {
  const path = window.location.pathname;
  if (path !== "/" && path !== "/index.html") {
    return true;
  }
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (hash && !SECTION_META[hash]) {
    return true;
  }
  return false;
}

export default function App() {
  const [isNotFound, setIsNotFound] = useState(checkIsNotFound);
  const [activeSection, setActiveSection] = useState(() => {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    return SECTION_META[hash] ? hash : "home";
  });
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
      if (metaTheme) metaTheme.setAttribute("content", "#080808");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
      if (metaTheme) metaTheme.setAttribute("content", "#FFFFFF");
    }
  }, [isDark]);

  // Dynamic document title & meta description
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (isNotFound) {
      document.title = "404 — Page Not Found | Sabari Abinaya K";
      if (metaDesc) {
        metaDesc.setAttribute(
          "content",
          "The requested page could not be found on Sabari Abinaya K's portfolio."
        );
      }
      return;
    }

    const activeMeta = SECTION_META[activeSection] || SECTION_META.home;
    document.title = activeMeta.title;
    if (metaDesc) {
      metaDesc.setAttribute("content", activeMeta.description);
    }
  }, [activeSection, isNotFound]);

  // Sync browser popstate/hashchange for 404 & section navigation
  useEffect(() => {
    const syncRoute = () => {
      const notFound = checkIsNotFound();
      setIsNotFound(notFound);
      if (!notFound) {
        const hash = window.location.hash.replace("#", "").toLowerCase();
        if (hash && SECTION_META[hash]) {
          setActiveSection(hash);
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };
    window.addEventListener("popstate", syncRoute);
    window.addEventListener("hashchange", syncRoute);
    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", syncRoute);
    };
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    if (isNotFound) return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isNotFound]);

  const navigateToSection = (sectionId) => {
    const target = SECTION_META[sectionId] ? sectionId : "home";
    if (isNotFound || window.location.pathname !== "/") {
      window.history.pushState(null, "", `/#${target}`);
      setIsNotFound(false);
    }
    setActiveSection(target);
    requestAnimationFrame(() => {
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  };

  const handleGoHome = () => {
    window.history.pushState(null, "", "/");
    setIsNotFound(false);
    setActiveSection("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#FFFFFF] text-[#51464A] dark:bg-[#080808] dark:text-[#F5F0F1]">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activePage={isNotFound ? "" : activeSection}
        onNavigate={navigateToSection}
      />

      <main className="flex-1">
        {isNotFound ? (
          <NotFound onGoHome={handleGoHome} onGoSection={navigateToSection} />
        ) : (
          <>
            <Hero onNavigate={navigateToSection} />
            <AboutEducation />
            <Skills />
            <Projects />
            <ExperienceHackathons onNavigate={navigateToSection} />
            <Credentials />
            <Contact />
          </>
        )}
      </main>

      <Footer onNavigate={navigateToSection} />
    </div>
  );
}
