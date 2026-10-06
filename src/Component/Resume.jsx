import React, { useState } from "react";
import {
  FaDownload,
  FaEye,
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaFilePdf,
  FaCheckCircle,
  FaTimes,
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaTrophy,
  FaCode,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function Resume() {
  const [activeTab, setActiveTab] = useState("education");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const resumeData = {
    personal: {
      name: "Avneesh Sharma",
      title: "Full Stack Developer | MERN & Python GenAI",
      phone: "+91 6387167808",
      email: "avneesh149m@gmail.com",
      github: "github.com/Avneesh687",
      linkedin: "linkedin.com/in/avneesh687",
      leetcode: "leetcode.com/u/Avneesh-Sharma/",
      summary:
        "Computer Applications graduate pursuing Master of Computer Applications (MCA). Skilled in full-stack MERN development (MongoDB, Express.js, React.js, Node.js), Python AI integrations, and Data Structures & Algorithms in C++ with 500+ problems solved on LeetCode.",
    },
    education: [
      {
        degree: "Master of Computer Applications (MCA)",
        institution:
          "Chhatrapati Shahu Ji Maharaj University, Kanpur, Uttar Pradesh",
        year: "2026 – 2028",
        status: "Currently Pursuing",
        highlights: [
          "Advanced computer applications, software engineering principles, distributed systems, and modern web architectures.",
          "Continuing active competitive programming and full-stack project development.",
        ],
      },
      {
        degree: "Bachelor of Computer Applications (BCA)",
        institution:
          "Chhatrapati Shahu Ji Maharaj University, Kanpur, Uttar Pradesh",
        year: "2023 – 2026",
        status: "CGPA: 7.63 / 10",
        highlights: [
          "Core coursework: Data Structures, OOPs, Database Management Systems (DBMS), Web Technologies, Operating Systems.",
          "Graduated with strong academic performance (CGPA 7.63/10).",
        ],
      },
    ],
    projects: [
      {
        title: "ShopNest – Full-Stack E-Commerce Platform",
        tech: "MERN, Redux Toolkit",
        points: [
          "Developed a full-stack e-commerce platform using MongoDB, Express.js, React.js, and Node.js with user authentication and protected routes using JWT.",
          "Integrated Cloudinary for secure product image storage and management.",
          "Built an admin dashboard for product CRUD operations, order management, and revenue analytics.",
          "Implemented global state management using Redux Toolkit and Context API, with the application deployed on Render.",
          "Implemented cart and order management functionality, allowing users to add products to cart, place orders, and view their order status.",
        ],
      },
      {
        title: "WonderStay – Travel Listing Platform",
        tech: "Node.js, Express.js, MongoDB Atlas, EJS",
        points: [
          "Developed a full-stack travel listing platform with property CRUD operations, user authentication, authorization, reviews, and cloud-based image management.",
          "Built with Node.js, Express.js, MongoDB Atlas, and EJS templating engine.",
          "Implemented user authentication and authorization with session management.",
          "Integrated Cloudinary for cloud-based image upload and storage.",
          "Applied layered security Frontend UI protection and backend middleware authorization to prevent unauthorized access.",
        ],
      },
      {
        title: "AI-Powered ATS Resume Screening System",
        tech: "Python, Groq API, Llama 3.3, Pydantic",
        points: [
          "Developed an AI-powered ATS system to parse PDF and DOCX resumes and extract structured candidate information using Llama 3.3 and Pydantic.",
          "Implemented job description analysis to extract required skills, preferred skills, experience, education requirements, and responsibilities.",
          "Built an ATS scoring engine to evaluate candidates based on skills, experience, education, and project relevance, generating scores out of 100.",
          "Automated candidate ranking by processing multiple resumes and identifying top and bottom candidates based on job-specific requirements.",
        ],
      },
    ],
    achievements: [
      {
        title: "500+ DSA Problems on LeetCode",
        description:
          "Solved over 500 Data Structures & Algorithms challenges primarily in C++.",
        badge: "LeetCode DSA",
        icon: <SiLeetcode className="text-amber-500" />,
      },
      {
        title: "50+ LeetCode Contests & 1500 Peak Rating",
        description:
          "Regularly participated in weekly/biweekly coding contests, reaching a peak rating of 1500.",
        badge: "Competitive",
        icon: <FaTrophy className="text-blue-500" />,
      },
      {
        title: "Code Clash Competition – IIT Jodhpur",
        description:
          "Participated in the competitive coding challenge Code Clash organized by IIT Jodhpur.",
        badge: "IIT Jodhpur",
        icon: <FaAward className="text-purple-500" />,
      },
    ],
    technicalSkills: {
      languages: ["C++", "Java", "JavaScript", "Python"],
      frameworks: [
        "React.js",
        "Node.js",
        "Express.js",
        "EJS",
        "Tailwind CSS",
        "Bootstrap",
        "Redux Toolkit",
      ],
      databases: ["MongoDB", "MongoDB Atlas", "SQL"],
      tools: ["Git", "GitHub", "Postman", "Cloudinary", "Render"],
    },
  };

  return (
    <section
      id="resume"
      className="py-24 px-6 relative overflow-hidden bg-slate-50/70 dark:bg-slate-900/40"
    >
      {/* Background Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold text-xs tracking-wider uppercase mb-4 border border-blue-200 dark:border-blue-800 shadow-sm">
            <FaFilePdf className="text-blue-600 dark:text-blue-400" />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Resume &amp;{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Qualifications
            </span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            Complete educational background, flagship projects, and competitive
            programming achievements.
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a
              href="/resume.pdf"
              download="Avneesh_Sharma_Resume.pdf"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <FaDownload className="text-sm group-hover:translate-y-0.5 transition-transform" />
              <span>Download Resume PDF</span>
            </a>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaEye className="text-sm" />
              <span>Interactive CV Preview</span>
            </button>
          </div>
        </div>

        {/* Interactive Tabs */}
        <div className="flex justify-center mb-10 px-2">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-200/80 dark:bg-slate-800/80 backdrop-blur-md border border-slate-300/60 dark:border-slate-700 shadow-sm">
            <button
              onClick={() => setActiveTab("education")}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 ${
                activeTab === "education"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <FaGraduationCap className="text-sm sm:text-base" />
              <span>Education</span>
            </button>

            <button
              onClick={() => setActiveTab("projects")}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 ${
                activeTab === "projects"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <FaCode className="text-sm sm:text-base" />
              <span>Projects Summary</span>
            </button>

            <button
              onClick={() => setActiveTab("achievements")}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 ${
                activeTab === "achievements"
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <FaAward className="text-sm sm:text-base" />
              <span>Achievements</span>
            </button>
          </div>
        </div>

        {/* Tab Content Cards */}
        <div className="max-w-4xl mx-auto">
          {/* Education Tab */}
          {activeTab === "education" && (
            <div className="space-y-6">
              {resumeData.education.map((item, index) => (
                <div
                  key={index}
                  className="p-6 md:p-8 rounded-2xl bg-white/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 shadow-md shadow-slate-200/50 dark:shadow-none hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-xl transition-all duration-300 relative group"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {item.degree}
                    </h3>
                    <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 self-start md:self-auto">
                      {item.year}
                    </span>
                  </div>
                  <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-4">
                    {item.institution} &bull;{" "}
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      {item.status}
                    </span>
                  </p>
                  <ul className="space-y-2">
                    {item.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300 text-sm"
                      >
                        <FaCheckCircle className="text-blue-500 mt-1 flex-shrink-0 text-xs" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === "projects" && (
            <div className="space-y-6">
              {resumeData.projects.map((item, index) => (
                <div
                  key={index}
                  className="p-6 md:p-8 rounded-2xl bg-white/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 shadow-md shadow-slate-200/50 dark:shadow-none hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-xl transition-all duration-300 relative group"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {item.title}
                    </h3>
                    <span className="px-3 py-1 text-xs font-semibold rounded-md bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300 self-start md:self-auto">
                      {item.tech}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {item.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300 text-sm"
                      >
                        <FaCheckCircle className="text-indigo-500 mt-1 flex-shrink-0 text-xs" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Achievements Tab */}
          {activeTab === "achievements" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {resumeData.achievements.map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-white/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 shadow-md shadow-slate-200/50 dark:shadow-none hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-700/80 flex items-center justify-center text-2xl mb-4">
                      {item.icon}
                    </div>
                    <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 mb-2">
                      {item.badge}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full-Screen Resume Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 md:p-8 overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
                  <FaFilePdf className="text-lg" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    Avneesh Sharma – Official Resume
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Full Stack Developer &bull; MCA (2026-2028) &bull; BCA (CGPA
                    7.63)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  download="Avneesh_Sharma_Resume.pdf"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <FaDownload />
                  <span>Download</span>
                </a>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                >
                  <FaTimes className="text-lg" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 md:p-10 space-y-7 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
              {/* Header Details */}
              <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                      {resumeData.personal.name}
                    </h1>
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">
                      {resumeData.personal.title}
                    </p>
                  </div>
                  <div className="text-xs space-y-1 text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <FaPhone className="text-blue-500" />
                      <span>{resumeData.personal.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaEnvelope className="text-blue-500" />
                      <span>{resumeData.personal.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaLinkedin className="text-blue-600" />
                      <span>{resumeData.personal.linkedin}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaGithub className="text-slate-700 dark:text-slate-300" />
                      <span>{resumeData.personal.github}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-3 border-b border-blue-100 dark:border-blue-900/50 pb-1">
                  Education
                </h2>
                <div className="space-y-3 text-xs">
                  {resumeData.education.map((edu, idx) => (
                    <div key={idx} className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white text-sm">
                          {edu.institution}
                        </div>
                        <div className="text-blue-600 dark:text-blue-400 italic">
                          {edu.degree}
                        </div>
                      </div>
                      <div className="text-right font-semibold text-slate-600 dark:text-slate-300">
                        <div>{edu.year}</div>
                        <div className="text-emerald-600 dark:text-emerald-400">
                          {edu.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-3 border-b border-blue-100 dark:border-blue-900/50 pb-1">
                  Projects
                </h2>
                <div className="space-y-4 text-xs">
                  {resumeData.projects.map((proj, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-center text-sm font-bold text-slate-900 dark:text-white mb-1">
                        <span>{proj.title}</span>
                        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 italic">
                          {proj.tech}
                        </span>
                      </div>
                      <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1">
                        {proj.points.map((p, pI) => (
                          <li key={pI}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-3 border-b border-blue-100 dark:border-blue-900/50 pb-1">
                  Technical Skills
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">
                      Programming Languages:{" "}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      {resumeData.technicalSkills.languages.join(", ")}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">
                      Libraries &amp; Frameworks:{" "}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      {resumeData.technicalSkills.frameworks.join(", ")}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">
                      Databases:{" "}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      {resumeData.technicalSkills.databases.join(", ")}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">
                      Tools &amp; Platforms:{" "}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      {resumeData.technicalSkills.tools.join(", ")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-3 border-b border-blue-100 dark:border-blue-900/50 pb-1">
                  Achievements
                </h2>
                <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                  <li>Solved 500+ DSA problems on LeetCode using C++.</li>
                  <li>
                    Participated in 50+ LeetCode contests, achieving a peak
                    contest rating of 1500.
                  </li>
                  <li>
                    Participated in a Code Clash coding competition organized by
                    IIT Jodhpur.
                  </li>
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm font-semibold rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                Close
              </button>
              <a
                href="/resume.pdf"
                download="Avneesh_Sharma_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all"
              >
                <FaDownload className="text-xs" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
