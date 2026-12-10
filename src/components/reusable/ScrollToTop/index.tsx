"use client";
import React, { useState, useEffect } from "react";
import { ChevronUpIcon } from "../Icons";

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            // Calculate 60% of the total scrollable height
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const threshold = scrollHeight * 0.6; // 60% threshold as requested

            if (window.pageYOffset > threshold) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility, { passive: true });
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-8 right-8 z-[99] p-3 rounded-xl bg-white dark:bg-dark-200 border border-border-color shadow-lg transition-all duration-500 text-gray-600 dark:text-gray-400 hover:text-primary ${isVisible
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 translate-y-10 pointer-events-none"
                }`}
            aria-label="Scroll to top"
        >
            <ChevronUpIcon className="w-6 h-6" />
        </button>
    );
}
