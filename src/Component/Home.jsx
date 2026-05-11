import React, { useState } from "react";

export default function HomeSection() {
    const [hoveredBtn, setHoveredBtn] = useState(null);

    return (
        <div id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-6 py-20">
            <div className="max-w-4xl w-full text-center space-y-8">

                {/* Main Content */}
                <div className="space-y-6 animate-fade-in">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                        <span className="text-sm text-blue-300">Available for work</span>
                    </div>

                    {/* Main Heading */}
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                            Hi, I'm{" "}
                            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                                Avneesh
                            </span>
                        </h2>

                        {/* Subheading */}
                        <h2 className="text-xl md:text-2xl text-gray-300 font-semibold">
                            Full Stack Developer (MERN)
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        I like building web apps that actually work well from both the frontend and backend side. While learning the MERN stack, I’ve worked on things like authentication, CRUD, and APIs through my projects. I’m still learning every day and looking for opportunities to gain real experience and improve.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
                        {/* Primary Button */}
                        <button
                            onMouseEnter={() => setHoveredBtn("projects")}
                            onMouseLeave={() => setHoveredBtn(null)}
                            className="relative px-4 py-3 rounded-lg font-semibold text-white overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 group-hover:from-blue-600 group-hover:to-cyan-600 transition-all duration-300" />
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-white transition-opacity duration-300" style={{ mixBlendMode: "overlay" }} />
                            <span className="relative flex items-center justify-center gap-2 hover:text-black">
                                <a href="#projects">View Projects</a>
                                <span className={`transition-transform duration-300 ${hoveredBtn === "projects" ? "translate-x-1" : ""}`}>
                                    →
                                </span>
                            </span>
                        </button>

                        {/* Secondary Button */}
                        <button
                            onMouseEnter={() => setHoveredBtn("contact")}
                            onMouseLeave={() => setHoveredBtn(null)}
                            className="px-6 py-3 rounded-lg font-semibold text-white border-2 border-gray-600 hover:border-blue-400 bg-gray-800/30 hover:bg-gray-800/60 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-blue-400/20 group"
                        >
                            <span className="flex items-center justify-center gap-2">
                               
                                <a href="#contact">Contact Me</a>
                                <span className={`transition-transform duration-300 ${hoveredBtn === "contact" ? "translate-x-1" : ""}`}>
                                    ↓
                                </span>
                            </span>
                        </button>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="pt-12 animate-bounce">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll to explore</span>
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
        </div>
    );
}