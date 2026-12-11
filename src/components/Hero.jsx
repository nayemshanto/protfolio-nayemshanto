import { CodeXml, Download, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaFacebook } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#06080f] px-6 sm:px-10 pt-28 pb-16"
    >
      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute top-20 left-10 w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />

      {/* Main Container (max-w-6xl for proper alignment) */}
      <div className="relative z-10 max-w-[70vw] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 text-center lg:text-left mt-10 md:mt-0">
          <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-cyan-400 text-base sm:text-lg font-semibold mb-4">
            <CodeXml size={22} />
            <span>Hello, I'm</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-4">
            Md. Nayem{" "}
            <span className="bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Islam
            </span>
          </h1>

          <h2 className="text-xl sm:text-3xl font-bold text-slate-200 mb-6">
            MERN / Graphic Designer
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
            I build modern, responsive and user-friendly websites using React,
            JavaScript and Tailwind CSS. I love creating beautiful digital
            experiences.
          </p>

          {/* Fixed Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-linear-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:scale-105 transition duration-300"
            >
              <span>View Projects</span>
              <ArrowRight size={19} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl border border-blue-400/60 bg-white/3 text-white font-semibold hover:bg-blue-500 hover:border-blue-500 hover:scale-105 transition duration-300"
            >
              <Download size={19} />
              <span>Download CV</span>
            </a>
          </div>

          {/* Fixed Social Icons (Capital 'F' in FaGithub, etc.) */}
          <div className="flex justify-center lg:justify-start items-center gap-4 mt-10">
            <a
              href="https://github.com/nayemshanto"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:-translate-y-1 transition duration-300"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/nayemshanto/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:-translate-y-1 transition duration-300"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="https://www.facebook.com/nayemshnto"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:-translate-y-1 transition duration-300"
            >
              <FaFacebook size={20} />
            </a>

            <a
              href="mailto:nayemshantobd@gmail.com"
              aria-label="Email"
              className="w-11 h-11 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:-translate-y-1 transition duration-300"
            >
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 rounded-full bg-linear-to-r from-blue-500 to-cyan-400 blur-2xl opacity-35" />

            <div className="relative w-full h-full rounded-full p-1 bg-linear-to-r from-blue-500 to-cyan-400 shadow-2xl shadow-cyan-500/20">
              <img
                src="/profile.png"
                alt="Md. Nayem Islam"
                className="w-full h-full rounded-full object-cover border-4 border-[#080b14]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

