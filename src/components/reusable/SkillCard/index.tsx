import React from "react";

// Reusable skill card for technologies
export default function SkillCard({ name, icon }) {
  return (
    <div className="skill-card">
      <img
        src={icon}
        alt=""
        className="w-12 h-12 mb-4 object-contain dark:brightness-0 dark:invert"
      />
      <p className="text-gray-600 dark:text-gray-400 font-medium text-sm">
        {name}
      </p>
    </div>
  );
}
