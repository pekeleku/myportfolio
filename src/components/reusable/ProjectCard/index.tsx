import React from "react";

// Reusable project card
export default function ProjectCard({
    title,
    description,
    image,
    onOpen,
    tags = [],
    featured = false,
    isPrivate = false
}) {
    return (
        <article
            className={`project-card group ${featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
        >
            {/* Image Container */}
            <div className="relative overflow-hidden rounded-t-3xl">
                <img
                    src={image}
                    alt={title}
                    className="project-card-image"
                />

                {/* Featured Badge */}
                {featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-red-700 to-red-900 text-white text-xs font-semibold z-10 shadow-lg">
                        Featured
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-red-700 dark:group-hover:text-red-500 transition-colors duration-300">
                    <button
                        type="button"
                        onClick={onOpen}
                        aria-haspopup="dialog"
                        className="text-left after:absolute after:inset-0 after:z-20"
                    >
                        {title}
                    </button>
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {description}
                </p>

                <p className="text-sm font-medium text-primary dark:text-red-400 mb-4">
                    {isPrivate ? "Private Project · View Details" : "View Details"}
                </p>

                {/* Tags */}
                {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag, tagIndex) => (
                            <span key={tagIndex} className="tech-tag">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </article>
    );
}
