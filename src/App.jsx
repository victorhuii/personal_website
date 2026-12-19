import {
  useEffect,
  useState,
} from "react";

import "./App.css";
import "./styles/motion.css";
import "./styles/intro.css";
import "./styles/creation.css";
import "./styles/ripple.css";
import "./styles/landing.css";
import "./styles/page-entrance.css";
import WorkPage from "./pages/WorkPage";
import ProjectsPage from "./pages/ProjectsPage";
import MissionGuardPage from "./pages/MissionGuardPage";
import MarsTerrainPage from "./pages/MarsTerrainPage";

import TopHeader from "./components/TopHeader";
import GooglyCursor from "./components/GooglyCursor";
import Footer from "./components/Footer";

import AboutPage from "./pages/AboutPage";
import IntroPage from "./pages/IntroPage";
import PortfolioPage from "./pages/PortfolioPage";
import LandingPage from "./pages/LandingPage";
import RipplePage from "./pages/RipplePage";
import "./styles/interaction-motion.css";


function pageFromHash() {
  const page =
    window.location.hash
      .replace(
        /^#\//,
        ""
      )
      .toLowerCase();


  /*
  No hash = landing page.
  */

  if (
    !page ||
    page === "home"
  ) {
    return "home";
  }


  /*
  Old links continue working.

  Art + Intro both open
  the Portfolio page.
  */

  if (
    page === "art" ||
    page === "intro" ||
    page === "portfolio"
  ) {
    return "portfolio";
  }


  /*
  Old hand-character creation
  route goes home now.
  */

  if (
    page === "creation"
  ) {
    return "home";
  }


  if (
    [
      "work",
      "projects",
      "projects/missionguard",
      "projects/mars-terrain",
      "about",
      "photography",
      "creation-2",
    ].includes(
      page
    )
  ) {
    return page;
  }


  return "home";
}



function AppContent() {
  const [
    page,
    setPage,
  ] =
    useState(
      pageFromHash
    );


  useEffect(() => {
    function handleHashChange() {
      const nextPage =
        pageFromHash();


      setPage(
        nextPage
      );


      /*
      Whenever we navigate to a
      separate page, begin at top.
      */

      const root =
        document.documentElement;


      const previousBehavior =
        root.style.scrollBehavior;


      root.style.scrollBehavior =
        "auto";


      window.scrollTo({
        top: 0,

        left: 0,

        behavior:
          "auto",
      });


      root.style.scrollBehavior =
        previousBehavior;
    }


    window.addEventListener(
      "hashchange",
      handleHashChange
    );


    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };
  }, []);


  useEffect(() => {
    const titles = {
      home: "Victor Hui | Software Engineering & Data Science",
      work: "Work — Victor Hui",
      projects: "Projects — Victor Hui",
      about: "About — Victor Hui",
      portfolio: "Photography — Victor Hui",
      photography: "Photography gallery — Victor Hui",
      "projects/missionguard": "MissionGuard — Victor Hui",
      "projects/mars-terrain": "Mars Rover Terrain Segmentation — Victor Hui",
      "creation-2": "Particle study — Victor Hui",
    };
    document.title = titles[page];
  }, [page]);

  /*
  =====================================
  LANDING PAGE
  =====================================
  */

  if (
    page === "home"
  ) {
    return (
      <LandingPage />
    );
  }


  /*
  =====================================
  PORTFOLIO

  Signature intro, followed by the photography gallery.
  =====================================
  */

  if (
    page === "portfolio"
  ) {
    return <IntroPage onEnter={() => { window.location.hash = "#/photography"; }} />;
  }

  if (
    page === "photography"
  ) {
    return (
      <PortfolioPage />
    );
  }


  /*
  =====================================
  PARTICLE STUDY
  =====================================
  */

  if (
    page === "creation-2"
  ) {
    return (
      <RipplePage />
    );
  }


  /*
  =====================================
  ABOUT PAGE

  Completely separate from Landing.
  =====================================
  */

  if (
    page === "about"
  ) {
    return (
      <div className="page">

        <TopHeader
          page="about"
        />


        <AboutPage />

      </div>
    );
  }


  /* Work and Projects share the main site header and footer. */

  if (
    page === "work" || page === "projects" || page === "projects/missionguard" || page === "projects/mars-terrain"
  ) {
    return (
      <div className="page">

        <TopHeader page={page.startsWith("projects") ? "projects" : page} />
        {page === "projects/mars-terrain" ? <MarsTerrainPage /> : page === "projects/missionguard" ? <MissionGuardPage /> : page === "projects" ? <ProjectsPage /> : <WorkPage />}
        <Footer />

      </div>
    );
  }


  return (
    <LandingPage />
  );
}

export default function App() {
  return <>
    <a className="skip-to-main" href="#main-content" onClick={event => {
      const main = document.querySelector("main");
      if (!main) return;
      event.preventDefault();
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: "start" });
    }}>Skip to content</a>
    <GooglyCursor />
    <AppContent />
  </>;
}
