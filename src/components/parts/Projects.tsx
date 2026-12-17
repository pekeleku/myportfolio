"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeader from "@/components/reusable/SectionHeader";
import ProjectCard from "@/components/reusable/ProjectCard";
import CustomSlider from "@/components/reusable/CustomeSlider/CustomSlider";
import { OutlineButton } from "@/components/reusable/Button";
import { ExternalLinkIcon } from "@/components/reusable/Icons";

type Project = {
  title: string;
  description: string;
  image: string;
  link?: string;
  tags: string[];
  featured: boolean;
  contributions?: { title: string; description: string }[];
  screenshots?: { src: string; caption: string }[];
};

export default function Projects() {
  const [activeTab, setActiveTab] = useState("professional");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  const professionalProjects: Project[] = [
    {
      title: "Integrated Command Center (Backoffice)",
      description:
        "A dynamic and customizable dashboard built to monitor and manage operational data in real time through a flexible interface.",
      image: "./img/projects/p6.webp",
      contributions: [
        {
          title: "Custom Dashboard Builder",
          description:
            "I built the interface for creating and managing custom dashboards, including field, chart, and GIS map configuration. The data entry and edit forms use field definitions fetched from the API by dashboard ID. The chart editor validates the selected fields against the requirements of each chart type.",
        },
        {
          title: "Social Media Analytics",
          description:
            "I built backoffice features for managing crawler accounts and sources. The data collected from those sources feeds the Social Media Analytics section of the Command Center dashboard.",
        },
      ],
      screenshots: [
        {
          src: "/img/projects/command-center-fields.webp",
          caption: "Configuring field types and validation rules.",
        },
        {
          src: "/img/projects/command-center-data.webp",
          caption: "Managing the records used as chart data.",
        },
        {
          src: "/img/projects/command-center-chart-preview.webp",
          caption: "Previewing a chart before it appears on the dashboard.",
        },
      ],
      tags: ["Next.js", "TailwindCSS", "Bootstrap"],
      featured: true,
    },
    {
      title: "Integrated Command Center (Dashboard)",
      description:
        "An operations dashboard for monitoring public services, waste management, and social media activity. It also includes AI-powered camera monitoring with face recognition (FR) and license plate recognition (LPR).",
      image: "./img/projects/p7.webp",
      contributions: [
        {
          title: "Custom Dashboard Views",
          description:
            "I built dashboard views that display the charts configured in the Backoffice for each submenu. Each chart keeps its own date selection, and its detail table shows records for that period. Users can also select an area on the GIS map to view its data.",
        },
        {
          title: "Social Media Analytics",
          description:
            "I built dashboard views that visualize crawler data through a keyword cloud and charts for publication and comment volumes. Users can open a paginated table to review individual comments for a selected platform and date.",
        },
      ],
      screenshots: [
        {
          src: "/img/projects/command-center-dashboard-gis.webp",
          caption: "Select an area on the GIS map to view its local data.",
        },
        {
          src: "/img/projects/command-center-dashboard-charts.webp",
          caption: "Charts configured in the Backoffice for a dashboard submenu.",
        },
        {
          src: "/img/projects/command-center-dashboard-details.webp",
          caption: "Detailed records for the selected chart period.",
        },
        {
          src: "/img/projects/command-center-social-analytics.webp",
          caption: "Social Media Analytics overview with a keyword cloud and volume charts.",
        },
        {
          src: "/img/projects/command-center-social-comments.webp",
          caption: "Paginated Facebook comment details for a selected date.",
        },
      ],
      tags: ["Next.js", "TailwindCSS", "Bootstrap", "ZoneMinder", "Socket.IO"],
      featured: true,
    },
    {
      title: "Prodia",
      description:
        "An internal CMS for managing Prodia's mobile app content and supporting administrative operations.",
      image: "./img/projects/p8.webp",
      contributions: [
        {
          title: "Mobile Content Management",
          description:
            "I built CMS features that let admins configure the mobile app’s home screen, manage image and video content, and update special offers.",
        },
        {
          title: "Access Control and Operations",
          description:
            "I built features for creating admin accounts and assigning access permissions, reviewing activity logs, managing BCA EDC terminals, and accessing reports.",
        },
      ],
      tags: ["Next.js", "TailwindCSS", "TanStack Query"],
      featured: true,
    },
    {
      title: "LMS Garuda Indonesia – PSSI National Steward Certification",
      description:
        "A learning management system for PSSI’s national football steward certification program. Candidates complete interactive modules in sequence, track progress by topic, and advance based on their scores across multiple quiz levels. Administrators manage certification through a dedicated backoffice.",
      image: "./img/projects/p9.webp",
      contributions: [
        {
          title: "Interactive Learning & Progress Tracking",
          description:
            "I built progress tracking for two types of interactive material: quizzes and lesson content. Quizzes send an API request when learners submit an answer. Lesson components report completion to the API after the required interaction, such as scrolling through a section, flipping cards, opening all expandable sections, reaching the last slide, or finishing a scenario.",
        },
      ],
      screenshots: [
        {
          src: "/img/projects/garuda-lms-interactive-lessons.webp",
          caption: "Interactive lesson checklist showing completed and pending activities.",
        },
        {
          src: "/img/projects/garuda-lms-quiz.webp",
          caption: "A multiple-choice quiz showing feedback after answer submission.",
        },
        {
          src: "/img/projects/garuda-lms-flip-cards.webp",
          caption: "Interactive cards that learners flip to reveal lesson content.",
        },
        {
          src: "/img/projects/garuda-lms-module-progress.webp",
          caption: "Module cards showing progress and completion status.",
        },
        {
          src: "/img/projects/garuda-lms-topic-overview.webp",
          caption: "Module overview with progress for each topic.",
        },
      ],
      tags: [
        "Next.js",
        "TailwindCSS",
        "shadcn/ui",
        "TypeScript",
        "TanStack Query",
      ],
      featured: false,
    },
    {
      title: "DNX (PT Dyno Nobel Indonesia)",
      description:
        "A visitor management system tailored to PT Dyno Nobel Indonesia. Visitors complete a series of dynamic registration forms and a safety induction as part of the check-in process.",
      image: "./img/projects/p10.webp",
      tags: ["Next.js", "TailwindCSS", "Bootstrap", "TanStack Query"],
      featured: false,
    },
    {
      title: "UPK Bangka Belitung - Smart VMS & Surveillance",
      description:
        "A visitor management system that integrates with the access control system (ACS) and vehicle gates using license plate recognition and RFID. The backoffice also supports AI-powered facial recognition and live ZoneMinder CCTV feeds over local and public networks.",
      image: "./img/projects/p11.webp",
      tags: [
        "Next.js",
        "TanStack Query",
        "Socket.io",
        "TailwindCSS",
        "ZoneMinder",
      ],
      featured: false,
    },
  ];

  const personalProjects: Project[] = [
    {
      title: "Luxspace",
      description:
        "Premium furniture e-commerce platform with cart system and product catalog",
      image: "./img/projects/p1.webp",
      link: "https://luxspace-pwa-mu.vercel.app/",
      tags: ["React.js", "Express.js", "TailwindCSS"],
      featured: false,
    },
    {
      title: "Lacaza Coffee",
      description:
        "Coffee ordering application with menu management and order tracking",
      image: "./img/projects/p2.webp",
      link: "https://lacazacoffe.vercel.app/",
      tags: ["React.js", "Express.js", "TailwindCSS"],
      featured: false,
    },
    {
      title: "Store Gaming",
      description: "Gaming store with product showcase and shopping features",
      image: "./img/projects/p3.webp",
      link: "https://stret.vercel.app/",
      tags: ["Next.js", "Express.js", "CSS Modules"],
      featured: false,
    },
  ];

  const tabs = [
    { key: "professional", label: "Professional" },
    { key: "personal", label: "Personal" },
  ];

  const projects =
    activeTab === "professional" ? professionalProjects : personalProjects;
  const isPrivate = activeTab === "professional";

  return (
    <section className="py-24 relative" id="portfolio">
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          badge="My Work"
          badgeColor="red"
          title="Featured"
          highlightedText="Projects"
          subtitle="A collection of projects I've built with passion and precision"
        />

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-12" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === tab.key
                  ? "bg-gradient-to-r from-red-700 to-red-900 text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-red-700/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid - keyed by tab so it re-mounts & replays the fade on switch */}
        <div key={activeTab} className="tab-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                image={project.image}
                onOpen={() => setSelectedProject(project)}
                tags={project.tags}
                featured={project.featured}
                isPrivate={isPrivate}
              />
            ))}
          </div>

          {/* View All Button - only in Personal tab */}
          {activeTab === "personal" && (
            <div className="text-center mt-12">
              <OutlineButton href="https://github.com/pekeleku">
                <span>View Public Projects on GitHub</span>
                <ExternalLinkIcon className="w-5 h-5" />
              </OutlineButton>
            </div>
          )}
        </div>

        <dialog
          ref={dialogRef}
          onClose={() => setSelectedProject(null)}
          aria-labelledby="project-detail-title"
          className="project-dialog m-auto max-h-[calc(100dvh_-_1rem)] w-[calc(100%_-_1rem)] max-w-2xl flex-col overflow-hidden rounded-xl bg-white p-0 text-gray-900 shadow-xl backdrop:bg-black/60 open:flex dark:bg-dark-200 dark:text-white sm:max-h-[85dvh] sm:w-11/12 sm:rounded-2xl"
        >
          {selectedProject && (
            <>
              <div className="flex shrink-0 items-start justify-between gap-2 py-3 pl-4 pr-2 sm:gap-3 sm:py-4 sm:pl-8 sm:pr-3">
                <h2 id="project-detail-title" className="min-w-0 break-words pt-1 text-lg font-bold leading-tight sm:text-2xl">
                  {selectedProject.title}
                </h2>
                <form method="dialog" className="shrink-0">
                  <button type="submit" className="footer-link min-h-11 rounded-lg px-3 text-sm font-medium">
                    Close
                  </button>
                </form>
              </div>
              <div className="project-dialog-content min-h-0 min-w-0 overflow-y-auto overscroll-contain px-4 pb-5 text-sm leading-relaxed sm:px-8 sm:pb-8 sm:text-base sm:leading-relaxed">
                <p className="mb-4 text-gray-600 dark:text-gray-400">
                  {selectedProject.description}
                </p>
                {selectedProject.contributions && (
                  <div className="mb-5">
                    <h3 className="mb-2 text-base font-semibold sm:text-lg">Selected Contributions</h3>
                    <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                      {selectedProject.contributions.map(({ title, description }) => (
                        <li key={title}>
                          <strong className="text-gray-900 dark:text-white">{title}</strong>
                          <p className="mt-1">{description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedProject.screenshots ? (
                  <div className="mb-10 px-6 dark:[&_.slick-dots_button::before]:!text-gray-300">
                    <CustomSlider
                      settings={{
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: false,
                        autoplay: false,
                        infinite: false,
                        arrows: true,
                        dots: true,
                        speed: 240,
                        responsive: [],
                      }}
                    >
                      {selectedProject.screenshots.map(({ src, caption }) => (
                        <figure key={src}>
                          <img
                            src={src}
                            alt={caption}
                            className="h-[min(32dvh,12rem)] w-full rounded-xl object-contain sm:h-[min(34dvh,18rem)]"
                          />
                          <figcaption aria-hidden="true" className="mt-2 min-h-10 text-center text-xs leading-relaxed text-gray-600 dark:text-gray-400 sm:text-sm">
                            {caption}
                          </figcaption>
                        </figure>
                      ))}
                    </CustomSlider>
                  </div>
                ) : (
                  <img
                    src={selectedProject.image}
                    alt={`Screenshot of ${selectedProject.title}`}
                    className="mb-5 max-h-80 w-full rounded-xl object-contain"
                  />
                )}
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="tech-tag">{tag}</span>
                  ))}
                </div>
                {selectedProject.link && (
                  <div className="mt-6">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary underline underline-offset-4 dark:text-red-400"
                    >
                      Open Live Demo
                    </a>
                  </div>
                )}
              </div>
            </>
          )}
        </dialog>
      </div>
    </section>
  );
}
