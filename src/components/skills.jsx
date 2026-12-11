import { useState } from "react";
import {
  FaPalette,
  FaCode,
  FaLayerGroup,
  FaDesktop,
  FaFileImage,
  FaGlobe,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaBezierCurve,
} from "react-icons/fa";
import {
  SiFigma,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiBootstrap,
} from "react-icons/si";

const skillGroups = {
  design: {
    title: "Graphic Design",
    subtitle: "Creative Design & Visual Identity",
    description:
      "Transforming ideas into memorable visual experiences through creative design, branding, and modern user interfaces.",
    icon: FaPalette,
    skills: [
      { name: "Photoshop", icon: FaFileImage, level: "Advanced" },
      { name: "Illustrator", icon: FaBezierCurve, level: "Intermediate" },
      { name: "Figma", icon: SiFigma, level: "Intermediate" },
      { name: "UI Design", icon: FaDesktop, level: "Intermediate" },
      { name: "Brand Identity", icon: FaLayerGroup, level: "Intermediate" },
      { name: "Image Editing", icon: FaPalette, level: "Advanced" },
    ],
  },
  mern: {
    title: "MERN Stack",
    subtitle: "Frontend & Backend Development",
    description:
      "Building fast, responsive, and scalable full-stack web applications using modern JavaScript technologies.",
    icon: FaCode,
    skills: [
      { name: "HTML5", icon: FaHtml5, level: "Advanced" },
      { name: "CSS3", icon: FaCss3Alt, level: "Advanced" },
      { name: "JavaScript", icon: SiJavascript, level: "Intermediate" },
      { name: "React.js", icon: SiReact, level: "Intermediate" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: "Advanced" },
      { name: "Node.js", icon: FaNodeJs, level: "Learning" },
      { name: "Express.js", icon: SiExpress, level: "Learning" },
      { name: "MongoDB", icon: SiMongodb, level: "Learning" },
      { name: "Git & GitHub", icon: FaGithub, level: "Intermediate" },
      { name: "Bootstrap", icon: SiBootstrap, level: "Intermediate" },
    ],
  },
};

const levelBadge = {
  Advanced: {
    style: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
    dot: "bg-emerald-400",
  },
  Intermediate: {
    style: "bg-purple-500/10 text-purple-300 border-purple-500/25",
    dot: "bg-purple-400",
  },
  Learning: {
    style: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    dot: "bg-amber-400",
  },
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("mern");
  const activeGroup = skillGroups[activeTab];
  const ActiveIcon = activeGroup.icon;

  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] bg-[#06080f] text-white px-4 sm:px-8 lg:px-12 py-24 flex items-center justify-center overflow-hidden">
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[3px] text-purple-300 bg-purple-500/10 border border-purple-500/25 mb-4">
            What I Can Do
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            My{" "}
            <span className="bg-linear-to-r from-purple-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
              Skills & Tools
            </span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap justify-center gap-2 p-2 rounded-2xl bg-[#0d1220] border border-white/10">
            {Object.entries(skillGroups).map(([key, group], index) => {
              const TabIcon = group.icon;
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`cursor-pointer flex items-center gap-3 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all ${
                    isActive
                      ? "bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/25"
                      : "text-slate-400 hover:text-white hover:bg-white/4"
                  }`}
                >
                  <TabIcon size={18} />
                  <span>
                    0{index + 1}. {group.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Panel */}
        <div className="rounded-3xl bg-linear-to-b from-[#0f1526] to-[#0a0e1a] border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="flex items-center gap-5 pb-8 mb-8 border-b border-white/10">
            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-300">
              <ActiveIcon size={28} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">{activeGroup.title}</h3>
              <p className="text-purple-400 text-sm">{activeGroup.subtitle}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {activeGroup.skills.map((skill) => {
              const Icon = skill.icon;
              const badge = levelBadge[skill.level];
              return (
                <div
                  key={skill.name}
                  className="group flex flex-col items-center text-center p-6 rounded-2xl bg-[#12182b]/80 border border-white/[0.07] hover:border-purple-500/50 hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-purple-500/15 border border-purple-500/20 text-purple-300 group-hover:scale-110 transition">
                    <Icon size={26} />
                  </div>
                  <h4 className="text-white font-semibold text-sm mt-4">
                    {skill.name}
                  </h4>
                  <span
                    className={`mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-medium rounded-full border ${badge.style}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                    {skill.level}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <p>
              Always learning, always improving.{" "}
              <span className="text-purple-400 font-semibold">
                Growing every day.
              </span>
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <FaGlobe className="text-purple-400" />
              <span>Available for freelance & full-time roles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
