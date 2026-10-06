import React, { useState } from "react";
import {
  FaDownload,
  FaArrowRight,
  FaCode,
  FaLayerGroup,
  FaCheckCircle,
  FaReact,
  FaNodeJs
} from "react-icons/fa";
import { SiMongodb, SiPython, SiCplusplus, SiLeetcode, SiRedux } from "react-icons/si";

export default function HomeSection() {
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const stats = [
    { label: "Core Stack", value: "MERN & Python", icon: <FaCode className="text-blue-500" /> },
    { label: "LeetCode Solved", value: "500+ DSA", icon: <SiLeetcode className="text-amber-500" /> },
    { label: "Contest Rating", value: "1500 Peak", icon: <FaLayerGroup className="text-indigo-500" /> },
  ];

  const floatingBadges = [
    { name: "React & Redux", icon: <FaReact className="text-[#61DAFB]" />, pos: "top-8 -left-6 md:-left-10" },
    { name: "Node.js & Express", icon: <FaNodeJs className="text-[#68A063]" />, pos: "bottom-12 -left-4 md:-left-8" },
    { name: "Python & GenAI", icon: <SiPython className="text-[#3776AB]" />, pos: "top-10 -right-6 md:-right-10" },
    { name: "C++ (500+ DSA)", icon: <SiCplusplus className="text-[#00599C]" />, pos: "bottom-10 -right-4 md:-right-8" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 px-6 flex items-center justify-center overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
    >
      {/* Background Decorative Blobs / Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-400/20 via-indigo-400/20 to-cyan-300/20 dark:from-blue-600/15 dark:via-indigo-600/15 dark:to-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10 text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 shadow-sm backdrop-blur-sm mb-6">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-bold text-blue-700 dark:text-blue-300 tracking-wide uppercase">
            MCA Candidate &bull; Open for SDE &amp; Full-Stack Roles
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            Avneesh Sharma
          </span>
        </h1>

        {/* Subheading / Roles */}
        <div className="inline-block px-4 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-lg md:text-2xl mb-6">
          Full-Stack Developer (MERN) &bull; 500+ LeetCode DSA &bull; GenAI
        </div>

        {/* Bio Paragraph */}
        <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Pursuing Master of Computer Applications with hands-on experience building full-stack platforms like <strong>ShopNest</strong>, <strong>WonderStay</strong>, and <strong>AI Resume ATS</strong> with Llama 3.3 &amp; Groq. Strong foundation in C++ Data Structures &amp; Algorithms.
        </p>

        {/* Call to Actions (Resume, Projects, Contact) */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {/* Primary Resume Button */}
          <a
            href="/resume.pdf"
            download="Avneesh_Sharma_Resume.pdf"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 group text-sm md:text-base"
          >
            <FaDownload className="text-sm group-hover:translate-y-0.5 transition-transform" />
            <span>Download Resume</span>
          </a>

          {/* View Projects Button */}
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group text-sm md:text-base"
          >
            <span>View Projects</span>
            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform text-blue-600 dark:text-blue-400" />
          </a>

          {/* Contact Button */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all text-sm md:text-base"
          >
            <span>Let's Talk</span>
          </a>
        </div>

        {/* Floating Interactive Card with Badges */}
        <div className="relative max-w-xl mx-auto my-6 p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
          {/* Tech Badges */}
          {floatingBadges.map((badge, idx) => (
            <div
              key={idx}
              className={`absolute ${badge.pos} hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg text-xs font-bold text-slate-800 dark:text-slate-200 animate-float`}
              style={{ animationDelay: `${idx * 0.7}s` }}
            >
              <span className="text-lg">{badge.icon}</span>
              <span>{badge.name}</span>
            </div>
          ))}

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4 divide-x divide-slate-100 dark:divide-slate-800">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center px-2">
                <div className="text-xl mb-1">{stat.icon}</div>
                <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll down pill */}
        <div className="pt-8">
          <a
            href="#resume"
            className="inline-flex flex-col items-center text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
          >
            <span className="text-[10px] uppercase font-bold tracking-widest mb-1.5">
              Explore Portfolio
            </span>
            <div className="w-5 h-8 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-start justify-center p-1 group-hover:border-blue-500 transition-colors">
              <div className="w-1.5 h-2 bg-blue-500 rounded-full animate-bounce" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
