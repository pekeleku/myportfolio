"use client";

import SectionHeader from "@/components/reusable/SectionHeader";
import SkillCard from "@/components/reusable/SkillCard";
import CustomSlider from "@/components/reusable/CustomeSlider/CustomSlider";

export default function Advantage() {
  const skills = [
    {
      name: "ReactJS",
      icon: "./img/advantage/react.svg",
    },
    {
      name: "Next.js",
      icon: "./img/advantage/icon-nextjs.svg",
    },
    {
      name: "TailwindCSS",
      icon: "./img/advantage/tailwind.svg",
    },
    {
      name: "TypeScript",
      icon: "./img/advantage/ts.svg",
    },
    {
      name: "Figma",
      icon: "./img/advantage/figma.svg",
    },
    {
      name: "Sass",
      icon: "./img/advantage/sass.svg",
    },
    {
      name: "Bootstrap",
      icon: "./img/advantage/bootstrap.svg",
    },
  ];

  const additionalSkills = [
    "TypeScript",
    "JavaScript",
    "Git",
    "REST APIs",
    "VS Code",
    "Jira (Agile / Scrum)",
  ];

  return (
    <section id="advantage" className="py-24 relative">
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          badge="What I Use"
          badgeColor="red"
          title="My"
          highlightedText="Super Powers"
          subtitle="Technologies and tools I work with to bring ideas to life"
        />

        {/* Skills Slider */}
        <CustomSlider
          settings={{
            centerMode: false,
            pauseOnHover: false,
            autoplaySpeed: 1500,
          }}
        >
          {skills.map((skill, index) => (
            <div key={index} className="px-2">
              <SkillCard
                name={skill.name}
                icon={skill.icon}
              />
            </div>
          ))}
        </CustomSlider>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 dark:text-gray-500 text-sm mb-4">
            Also experienced with
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalSkills.map((skill, index) => (
              <span key={index} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
