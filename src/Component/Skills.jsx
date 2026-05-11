import React, { useState } from 'react';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const skillCategories = [
    {
      id: 'languages',
      title: 'Programming Languages',
      symbol: '{ }',
      color: 'from-blue-500 to-cyan-500',
      borderColor: 'border-blue-500',
      skills: ['C++', 'JavaScript','Java','SQL'],
    },
    {
      id: 'web',
      title: 'Web Development',
      symbol: '</>',
      color: 'from-purple-500 to-pink-500',
      borderColor: 'border-purple-500',
      skills: ['React.js', 'Node.js', 'Express.js','MongoDB'],
    },
    {
      id: 'tools',
      title: 'Tools & Technologies',
      symbol: '⚙',
      color: 'from-amber-500 to-orange-500',
      borderColor: 'border-amber-500',
      skills: ['Git', 'GitHub', 'Postman', 'VS Code'],
    },
  ];

  return (
    <section id="skills" className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-6 py-20">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-16">
        <div className="text-center">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            TECH SKILLS
          </h2>
          <p className="text-gray-400 text-lg">
            Technologies and tools I'm proficient with
          </p>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {skillCategories.map((category) => {
          return (
            <div
              key={category.id}
              className={`group relative p-6 rounded-2xl border-2 ${category.borderColor} bg-gray-800/50 backdrop-blur-sm hover:bg-gray-800/80 transition-all duration-300 hover:shadow-2xl overflow-hidden`}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 bg-gradient-to-br ${category.color} transition-opacity duration-300 pointer-events-none`} />

              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} mb-4 group-hover:scale-110 transition-transform duration-300 text-white font-bold text-2xl`}>
                {category.symbol}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-5 text-white">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="space-y-2">
                {category.skills.map((skill, idx) => (
                  <div
                    key={skill}
                    onMouseEnter={() => setHoveredSkill(`${category.id}-${idx}`)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className={`flex items-center px-3 py-2 rounded-lg transition-all duration-200 ${
                      hoveredSkill === `${category.id}-${idx}`
                        ? `bg-gradient-to-r ${category.color} text-white scale-105`
                        : 'bg-gray-700/40 text-gray-300 hover:bg-gray-700/60'
                    }`}
                  >
                    <span className="inline-block w-2 h-2 rounded-full bg-current mr-3" />
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>

              {/* Bottom accent */}
              <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${category.color} w-0 group-hover:w-full transition-all duration-500`} />
            </div>
          );
        })}
      </div>
    </section>
  );
}