import { useState } from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projectList = [
  {
    title: "E-Commerce Web App",
    category: "MERN",
    description:
      "Full-stack online store with product filtering, cart management, and checkout UI.",
    tags: ["React", "Tailwind", "Node.js", "MongoDB"],
    live: "#",
    github: "#",
  },
  {
    title: "Modern Agency Brand Identity",
    category: "Design",
    description:
      "Complete brand guidelines, logo system, social media kit, and marketing banners.",
    tags: ["Illustrator", "Photoshop", "Branding"],
    live: "#",
    github: "#",
  },
  {
    title: "Task Management Dashboard",
    category: "MERN",
    description:
      "Clean dark-mode productivity dashboard with drag-and-drop workflow boards.",
    tags: ["React", "Tailwind CSS", "Express"],
    live: "#",
    github: "#",
  },
  {
    title: "SaaS Landing Page UI",
    category: "Design",
    description:
      "High-converting responsive web UI prototype designed with modular components.",
    tags: ["Figma", "UI/UX", "Design System"],
    live: "#",
    github: "#",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projectList
      : projectList.filter((item) => item.category === filter);

  return (
    <section className="min-h-[calc(100vh-80px)] bg-[#06080f] text-white px-4 sm:px-8 py-24">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[3px] text-purple-300 bg-purple-500/10 border border-purple-500/25 mb-4">
            My Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold">
            Featured{" "}
            <span className="bg-linear-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mb-12">
          {["All", "MERN", "Design"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition ${
                filter === cat
                  ? "bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/25"
                  : "bg-[#0d1220] border border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="group rounded-3xl bg-[#0d1220] border border-white/10 p-8 hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20 mb-4">
                  {project.category}
                </span>

                <h3 className="text-2xl font-bold group-hover:text-purple-300 transition">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-lg bg-white/3   text-slate-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
                <a
                  href={project.live}
                  className="flex items-center gap-2 text-sm font-semibold text-purple-400 hover:text-purple-300"
                >
                  <FaExternalLinkAlt size={13} />
                  <span>Live Demo</span>
                </a>
                <a
                  href={project.github}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white"
                >
                  <FaGithub size={15} />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
