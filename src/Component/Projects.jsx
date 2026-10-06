import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaRocket, FaStar, FaBrain, FaShoppingBag, FaHome } from "react-icons/fa";
import { SiMongodb, SiExpress, SiReact, SiNodedotjs, SiRedux, SiPython, SiTailwindcss } from "react-icons/si";

const projects = [
  {
    title: "ShopNest – Full-Stack E-Commerce Platform",
    category: "Full Stack MERN & Redux",
    image: "/projects/shopnest.jpg",
    icon: <FaShoppingBag className="text-blue-500" />,
    desc: "Comprehensive e-commerce platform built with MongoDB, Express.js, React.js, and Node.js with JWT authentication, Cloudinary image storage, admin dashboard for product/order CRUD & revenue analytics, and Redux Toolkit global state.",
    points: [
      "User authentication & protected routes using JWT.",
      "Integrated Cloudinary for secure product image management.",
      "Admin dashboard for product CRUD, order tracking, and revenue analytics.",
      "Global state management using Redux Toolkit & Context API, deployed on Render."
    ],
    tech: ["MERN Stack", "Redux Toolkit", "JWT Auth", "Cloudinary", "Render", "Context API"],
    link: "https://github.com/Avneesh687",
    live: "https://shopora-onlinestore.onrender.com",
    gradient: "from-blue-600 to-cyan-500",
    borderHover: "hover:border-blue-400 dark:hover:border-blue-500",
    badge: "MERN + Redux",
    highlight: "Featured E-Commerce",
  },
  {
    title: "WonderStay – Travel Listing Platform",
    category: "Full Stack Travel Platform",
    image: "/projects/wonderstay.jpg",
    icon: <FaHome className="text-emerald-500" />,
    desc: "Full-stack travel accommodation listing platform with complete property CRUD operations, user session authentication & authorization, review ratings, Cloudinary image storage, and layered security architecture.",
    points: [
      "Property CRUD operations, user reviews, and cloud-based image management.",
      "Built with Node.js, Express.js, MongoDB Atlas, and EJS templating engine.",
      "Session management with user authentication and authorization.",
      "Layered frontend UI protection and backend middleware authorization."
    ],
    tech: ["Node.js", "Express.js", "MongoDB Atlas", "EJS", "Cloudinary", "Session Auth"],
    link: "https://github.com/Avneesh687",
    live: "https://wonderstay-x2aj.onrender.com",
    gradient: "from-emerald-600 to-teal-500",
    borderHover: "hover:border-emerald-400 dark:hover:border-emerald-500",
    badge: "Full Stack",
    highlight: "Travel & Reviews",
  },
  {
    title: "AI-Powered ATS Resume Screening System",
    category: "AI / GenAI & Python",
    image: "/projects/ats_screening.jpg",
    icon: <FaBrain className="text-indigo-500" />,
    desc: "Intelligent ATS system that parses PDF/DOCX resumes, extracts structured information using Llama 3.3 and Pydantic via Groq API, analyzes job descriptions, and computes candidate relevance scores out of 100 with automated ranking.",
    points: [
      "Parses PDF & DOCX resumes with structured data extraction via Llama 3.3 & Pydantic.",
      "Job description analysis extracting required/preferred skills, experience, and education.",
      "ATS scoring engine evaluating candidates and generating scores out of 100.",
      "Automated candidate ranking processing multiple resumes for top talent."
    ],
    tech: ["Python", "Groq API", "Llama 3.3", "Pydantic", "AI / LLM", "PDF Parser"],
    link: "https://github.com/Avneesh687",
    live: "https://github.com/Avneesh687",
    gradient: "from-indigo-600 to-purple-600",
    borderHover: "hover:border-indigo-400 dark:hover:border-indigo-500",
    badge: "GenAI & Python",
    highlight: "Llama 3.3 & Groq",
  },
];

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-24 px-6 relative bg-white/70 dark:bg-slate-950/60 overflow-hidden"
    >
      {/* Background Decorative Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold text-xs tracking-wider uppercase mb-4 border border-blue-200 dark:border-blue-800 shadow-sm">
            <FaRocket className="text-blue-600 dark:text-blue-400" />
            <span>Featured Portfolio Projects</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Flagship{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Projects &amp; Systems
            </span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Real-world full-stack web applications, AI-powered systems, and scalable backend platforms.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredProject(idx)}
              onMouseLeave={() => setHoveredProject(null)}
              className={`group relative rounded-3xl bg-white/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 shadow-md shadow-slate-200/60 dark:shadow-none ${project.borderHover} hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden`}
            >
              {/* Top Accent Line */}
              <div
                className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${project.gradient} transition-all duration-300 z-20`}
              />

              {/* Project Image Preview with Overlay */}
              <div className="relative w-full h-52 overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {/* Badges on Top of Image */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 backdrop-blur-md shadow-sm">
                    {project.badge}
                  </span>
                  <span className="text-[11px] font-bold text-white bg-blue-600/90 backdrop-blur-md px-2.5 py-0.5 rounded-full shadow-sm">
                    {project.highlight}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  {/* Title & Icon */}
                  <div className="flex items-start gap-2.5 mb-2.5">
                    <div className="text-xl mt-0.5 flex-shrink-0">
                      {project.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {project.desc}
                  </p>

                  {/* Key Highlights Bullet points */}
                  <div className="space-y-1.5 mb-5">
                    {project.points.slice(0, 2).map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="text-blue-500 mt-0.5 flex-shrink-0">&bull;</span>
                        <span className="line-clamp-2">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-600/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-700/60">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      <span>View Project</span>
                    </a>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-600 transition-all hover:scale-[1.02]"
                      title="View Source Code on GitHub"
                    >
                      <FaGithub className="text-sm" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Explore Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-50 via-indigo-50 to-cyan-50 dark:from-slate-800/80 dark:via-slate-800/50 dark:to-slate-900 border border-blue-100 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-sm">
          <div>
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
              Want to explore more source code &amp; repositories?
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Discover my latest algorithms, experimental apps, and open-source projects on GitHub.
            </p>
          </div>
          <a
            href="https://github.com/Avneesh687"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm shadow-md transition-all hover:scale-105 flex-shrink-0"
          >
            <FaGithub className="text-base" />
            <span>github.com/Avneesh687</span>
          </a>
        </div>
      </div>
    </section>
  );
}

