import React from 'react';

const projects = [
  {
    name: 'MercadoIntel',
    status: 'In Production',
    role: 'Full-Stack Engineer & Data Analyst',
    description: 'A data intelligence tool for MercadoLibre users to analyze pricing trends and review sentiment. Built with clean architecture and a focus on actionable product insights.',
    tools: ['Python', 'Pandas', 'NumPy', 'TextBlob', 'NLTK', 'PostgreSQL', 'React', 'FastAPI'],
  },
  {
    name: 'Private Health Web Solutions',
    status: 'Active',
    role: 'Founder & Full-Stack Engineer',
    description: 'Custom website platform for private-sector doctors in Mexico. Focused on security, privacy, and modern responsive design. Scalable to a network of 100+ medical professionals.',
    tools: ['React', 'Tailwind CSS', 'PostgreSQL', 'Vercel', 'FastAPI'],
  },
  {
    name: 'Project Dismantle',
    status: 'Live',
    role: 'Full-Stack Engineer',
    description: 'This portfolio site — built from scratch to showcase my full-stack journey. Custom backend for email contact, performant React frontend, and clean architecture.',
    tools: ['React', 'Tailwind', 'Vercel', 'Node.js', 'Express'],
  },
];

const statusColors = {
  'In Production': 'bg-green-500/10 text-green-400 border-green-500/20',
  'Active': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Live': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
};

const Projects = () => {
  return (
    <section id="projects" className="w-full" data-aos="fade-up">

      {/* Section Header */}
      <div className="text-center mb-12">
        <p className="section-eyebrow">What I've Built</p>
        <h2 className="section-heading">Projects 🚀</h2>
        <div className="section-divider" />
        <p className="dark:text-slate-400 text-slate-600 text-sm mt-4 max-w-xl mx-auto">
          A collection of real products built to solve real problems.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <div
            key={i}
            className="group relative p-6 rounded-2xl dark:border border dark:border-slate-700/50 border-slate-200
              dark:bg-[#0e0c29] bg-white flex flex-col gap-4
              dark:hover:border-blue-500/30 hover:border-blue-400/30
              dark:hover:shadow-xl hover:shadow-xl
              dark:hover:shadow-blue-500/10 hover:shadow-blue-100/40
              hover:-translate-y-1 transition-all duration-300"
            data-aos="fade-up"
            data-aos-delay={i * 100}
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-6 right-6 h-0.5 rounded-full
              bg-gradient-to-r from-blue-500 to-purple-600
              scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

            {/* Status badge */}
            {project.status && (
              <span className={`w-fit text-xs px-2.5 py-0.5 rounded-full border font-medium ${statusColors[project.status]}`}>
                {project.status}
              </span>
            )}

            {/* Title */}
            <h3 className="text-lg font-bold dark:text-white text-slate-900 leading-tight">
              {project.name}
            </h3>

            {/* Description */}
            <p className="text-sm dark:text-slate-400 text-slate-600 leading-relaxed flex-1">
              {project.description}
            </p>

            {/* Role */}
            <p className="text-xs text-blue-400 font-medium">
              {project.role}
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 pt-2 border-t dark:border-slate-700/50 border-slate-100">
              {project.tools.map(tool => (
                <span
                  key={tool}
                  className="text-xs px-2.5 py-1 rounded-lg
                    dark:bg-slate-700/50 bg-slate-100
                    dark:text-slate-300 text-slate-600
                    dark:border border dark:border-slate-600/50 border-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Projects;
