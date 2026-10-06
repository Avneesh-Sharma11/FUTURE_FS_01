import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaJsSquare,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaBootstrap,
  FaCloud
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiCplusplus,
  SiPython,
  SiTailwindcss,
  SiPostman,
  SiRedux,
  SiRender,
  SiCloudinary
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

export default function Skills() {
  const skillCategories = [
    {
      id: "languages",
      title: "Programming Languages",
      desc: "Core coding & algorithmic logic",
      color: "from-blue-600 to-cyan-500",
      skills: [
        { name: "C++ (DSA)", icon: <SiCplusplus className="text-[#00599C]" />, level: "Advanced" },
        { name: "Java", icon: <FaJava className="text-[#E76F00]" />, level: "Proficient" },
        { name: "JavaScript", icon: <FaJsSquare className="text-[#F7DF1E]" />, level: "Advanced" },
        { name: "Python", icon: <SiPython className="text-[#3776AB]" />, level: "Proficient" },
      ],
    },
    {
      id: "frameworks",
      title: "Libraries & Frameworks",
      desc: "Full-stack web & state management",
      color: "from-indigo-600 to-purple-600",
      skills: [
        { name: "React.js", icon: <FaReact className="text-[#61DAFB]" />, level: "Advanced" },
        { name: "Redux Toolkit", icon: <SiRedux className="text-[#764ABC]" />, level: "Advanced" },
        { name: "Node.js", icon: <FaNodeJs className="text-[#68A063]" />, level: "Advanced" },
        { name: "Express.js", icon: <SiExpress className="text-slate-800 dark:text-slate-200" />, level: "Advanced" },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" />, level: "Advanced" },
        { name: "Bootstrap", icon: <FaBootstrap className="text-[#7952B3]" />, level: "Proficient" },
        { name: "EJS", icon: <VscCode className="text-[#B4CA65]" />, level: "Proficient" },
      ],
    },
    {
      id: "databases",
      title: "Databases & Storage",
      desc: "Cloud databases & relational queries",
      color: "from-emerald-600 to-teal-500",
      skills: [
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" />, level: "Advanced" },
        { name: "MongoDB Atlas", icon: <FaCloud className="text-[#47A248]" />, level: "Advanced" },
        { name: "SQL", icon: <FaDatabase className="text-amber-500" />, level: "Proficient" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Platforms",
      desc: "Cloud deployment & dev workflows",
      color: "from-amber-500 to-orange-600",
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-[#F05032]" />, level: "Advanced" },
        { name: "GitHub", icon: <FaGithub className="text-slate-900 dark:text-white" />, level: "Advanced" },
        { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" />, level: "Proficient" },
        { name: "Cloudinary", icon: <SiCloudinary className="text-[#3448C5]" />, level: "Proficient" },
        { name: "Render", icon: <SiRender className="text-slate-900 dark:text-white" />, level: "Proficient" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 relative bg-slate-50/50 dark:bg-slate-900/40 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold text-xs tracking-wider uppercase mb-4 border border-blue-200 dark:border-blue-800 shadow-sm">
            <span>Technical Skills</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Proficiencies
            </span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Languages, frameworks, databases, and deployment platforms from my verified skillset.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="p-7 md:p-8 rounded-3xl bg-white/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 shadow-md shadow-slate-200/50 dark:shadow-none hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {cat.desc}
                  </p>
                </div>
                <div
                  className={`w-3 h-3 rounded-full bg-gradient-to-r ${cat.color}`}
                />
              </div>

              {/* Skills List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cat.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200/60 dark:border-slate-600/40 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-white dark:hover:bg-slate-700 transition-all duration-200 group/item shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-xl flex-shrink-0 group-hover/item:scale-110 transition-transform">
                        {skill.icon}
                      </div>
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
