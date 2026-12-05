import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import MainPage from "./components/MainPage";
import CertificatesPage from "./components/CertificatesPage";
import FloatingActions from "./components/FloatingActions";
import { CASE_STUDY_MAP, ROUTE_META } from "./data/pageContent";

const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const ResearchPage = lazy(() => import("./pages/ResearchPage"));
const JourneyPage = lazy(() => import("./pages/JourneyPage"));
const InquiryPage = lazy(() => import("./pages/InquiryPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function getMetaForPath(pathname) {
  if (pathname === "/") return ROUTE_META.home;
  if (pathname === "/projects") return ROUTE_META.projects;
  if (pathname.startsWith("/projects/")) {
    const slug = pathname.replace("/projects/", "").replace(/\/+$/, "");
    const caseStudy = CASE_STUDY_MAP[slug];
    if (caseStudy) {
      return {
        title: `${caseStudy.title} — Case Study | Devakumar A`,
        description: `${caseStudy.subtitle}. ${caseStudy.summaryMetric}.`,
      };
    }
    return ROUTE_META.notFound;
  }
  if (pathname === "/research") return ROUTE_META.research;
  if (pathname === "/journey") return ROUTE_META.journey;
  if (pathname === "/inquiry") return ROUTE_META.inquiry;
  return ROUTE_META.notFound;
}

function AppShell() {
  const [currentPage, setCurrentPage] = useState("home"); // preserved for "/" certificates toggle
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to top on route change (or target section when returning to "/") & update title/meta
  useEffect(() => {
    const meta = getMetaForPath(location.pathname);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute("content", meta.description);
    }

    const scrollTarget = location.state && location.state.scrollTo;
    if (location.pathname === "/" && scrollTarget) {
      const timer = setTimeout(() => {
        setCurrentPage("home");
        requestAnimationFrame(() => {
          const el = document.getElementById(scrollTarget);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        });
      }, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.state]);

  // Function to smoothly scroll to elements on "/"
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavigate = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    if (currentPage !== "home") {
      setCurrentPage("home");
      setTimeout(() => {
        scrollToSection(id);
      }, 100);
    } else {
      scrollToSection(id);
    }
  };

  const homeElement =
    currentPage === "home" ? (
      <MainPage
        setCurrentPage={setCurrentPage}
        scrollToSection={scrollToSection}
      />
    ) : (
      <CertificatesPage />
    );

  return (
    <>
      <Header
        name="Devakumar A."
        resumeHref={`${import.meta.env.BASE_URL}assets/resume/Devakumar-A_Resume_Portfolio.pdf`}
        onNavigate={handleNavigate}
      />

      <FloatingActions />

      <div className="portfolio-app animate-fadeIn">
        <main>
          <Suspense fallback={<div className="subpage-loading">Loading…</div>}>
            <Routes>
              <Route path="/" element={homeElement} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/journey" element={<JourneyPage />} />
              <Route path="/inquiry" element={<InquiryPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
