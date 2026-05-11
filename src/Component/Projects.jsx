import React, { useState } from 'react';
import { FaGithub } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";

const projects = [
    {
        title: "mini Airbnb",
        desc: "Full stack MERN project with authentication, listing & reviews.",
        tech: ["React", "Node.js", "MongoDB", "Express"],
        link: "https://github.com/Avneesh-Sharma11/mini-Airbnb",
        live: "https://github.com/Avneesh-Sharma11/mini-Airbnb",
        color: "from-blue-500 to-cyan-500",
        borderColor: "border-blue-500",
    },
    {
        title: "URL Shortener",
        desc: "Created a URL shortener that turns long links into short, easy-to-share ones.",
        tech: ["React", "Node.js", "MongoDB", "Express"],
        link: "https://github.com/Avneesh-Sharma11/url-shortner",
        live: "https://frontend-0rga.onrender.com/",
        color: "from-blue-500 to-cyan-500",
        borderColor: "border-blue-500",
    },
    {
        title: "Book Store UI",
        desc: "Created a user-friendly bookstore interface with smooth navigation and clean design.",
        tech: ["React"],
        link: "https://github.com/Avneesh-Sharma11/Book-Store",
        live: "https://book-store-kappa-ten-38.vercel.app/",
        color: "from-blue-500 to-cyan-500",
        borderColor: "border-blue-500",
    },
];

export default function Projects() {
    const [hoveredProject, setHoveredProject] = useState(null);

    return (
        <section
            id="projects"
            className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-6 py-20"
        >
            {/* Header */}
            <div className="max-w-6xl mx-auto mb-16">
                <div className="text-center">
                    <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        MY PROJECTS
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Showcase of my recent work and expertise
                    </p>
                </div>
            </div>

            {/* Projects Grid */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                {projects.map((project, idx) => (
                    <div
                        key={idx}
                        onMouseEnter={() => setHoveredProject(idx)}
                        onMouseLeave={() => setHoveredProject(null)}
                        className={`group relative p-6 rounded-2xl border-2 ${project.borderColor} bg-gray-800/50 backdrop-blur-sm hover:bg-gray-800/80 transition-all duration-300 overflow-hidden h-full flex flex-col`}
                    >
                        {/* Gradient overlay on hover */}
                        <div
                            className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br ${project.color} transition-opacity duration-300 pointer-events-none`}
                        />

                        {/* Project Number Badge */}
                        <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br ${project.color} mb-4 text-white font-bold text-sm group-hover:scale-110 transition-transform duration-300`}>
                            {idx + 1}
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl font-semibold mb-3 text-white group-hover:bg-gradient-to-r group-hover:bg-clip-text transition-all duration-300" style={{
                            backgroundImage: hoveredProject === idx ? `linear-gradient(to right, var(--color-blue), var(--color-cyan))` : 'none',
                        }}>
                            {project.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-300 mb-4 flex-grow leading-relaxed">
                            {project.desc}
                        </p>

                        {/* Tech Tags */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.tech.map((t, i) => (
                                <span
                                    key={i}
                                    className={`px-3 py-1 text-xs font-medium rounded-full bg-gray-700/50 text-gray-200 border border-gray-600/50 hover:border-gray-500 transition-all duration-200 hover:bg-gray-700`}
                                >
                                    {t}
                                </span>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-6">
                            {/* Live Preview Button */}
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${hoveredProject === idx
                                        ? `bg-gradient-to-r ${project.color} text-white hover:scale-105`
                                        : "bg-gray-700/40 text-gray-200 hover:bg-gray-700/60"
                                    }`}
                                title="View Live Preview"
                            >
                                <FaExternalLinkAlt className="w-4 h-4" />
                                <span>Live</span>
                            </a>

                            {/* GitHub Button */}
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${hoveredProject === idx
                                        ? `bg-gradient-to-r ${project.color} text-white hover:scale-105`
                                        : "bg-gray-700/40 text-gray-200 hover:bg-gray-700/60"
                                    }`}
                                title="View on GitHub"
                            >
                                <FaGithub className="w-4 h-4" />
                                <span>Code</span>
                            </a>
                        </div>

                        {/* Bottom accent line */}
                        <div
                            className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${project.color} rounded-b-2xl w-0 group-hover:w-full transition-all duration-500`}
                        />
                    </div>
                ))}
            </div>

            {/* CTA Section */}
            <div className="max-w-6xl mx-auto mt-16 p-8 rounded-2xl border border-gray-700/50 bg-gray-800/30 backdrop-blur-sm text-center">
                <h3 className="text-2xl font-bold mb-3">Want to see more?</h3>
                <p className="text-gray-400 mb-6">
                    Check out my GitHub for additional projects and contributions
                </p>
                <a
                    href="https://github.com/Avneesh-Sharma11"
                    
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
                >
                    <span>Visit GitHub</span>
                    <span>→</span>
                </a>
            </div>
        </section>
    );
}