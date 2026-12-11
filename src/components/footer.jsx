import { Link } from "react-router-dom";
import { CodeXml, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook, FaHeart, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#06080f] text-white border-t border-white/10 overflow-hidden">
      {/* Top Subtle Cyan-Blue Glow Line */}
      <div className="w-full h-px bg-linear-to-r from-transparent via-cyan-400/50 to-transparent" />

      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 `w-[500px] h-[180px]` bg-blue-600/15 blur-[120px] rounded-full" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 py-12">
        {/* Top Row: Brand, Navigation Links & Social Icons */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/10">
          {/* Brand Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-linear-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition">
                <CodeXml size={18} />
              </div>
              <span className="text-lg font-bold tracking-tight">
                Md. Nayem{" "}
                <span className="bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  Islam
                </span>
              </span>
            </Link>
            <p className="text-xs text-slate-400">
              MERN Stack Developer & Graphic Designer
            </p>
          </div>

          {/* Multi-Page Navigation Links */}
          {/* <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-400">
            <Link to="/" className="hover:text-cyan-400 transition">
              Home
            </Link>
            <Link to="/about" className="hover:text-cyan-400 transition">
              About
            </Link>
            <Link to="/skills" className="hover:text-cyan-400 transition">
              Skills
            </Link>
            <Link to="/projects" className="hover:text-cyan-400 transition">
              Projects
            </Link>
            <Link to="/contact" className="hover:text-cyan-400 transition">
              Contact
            </Link>
          </nav> */}

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/nayemshanto"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:-translate-y-1 transition duration-300"
            >
              <FaGithub size={17} />
            </a>

            <a
              href="https://www.linkedin.com/in/nayemshanto/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:-translate-y-1 transition duration-300"
            >
              <FaLinkedin size={17} />
            </a>

            <a
              href="https://facebook.com/nayemshanto"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:-translate-y-1 transition duration-300"
            >
              <FaFacebook size={17} />
            </a>

            <a
              href="mailto:nayemshantobd@gmail.com"
              aria-label="Email"
              className="w-10 h-10 rounded-xl bg-white/4 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:-translate-y-1 transition duration-300"
            >
              <FaEnvelope size={17} />
            </a>
          </div>
        </div>

        {/* Bottom Row: Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <p className="flex items-center gap-1.5 text-center sm:text-left">
            © {new Date().getFullYear()} Built with{" "}
            <FaHeart className="text-cyan-400 animate-pulse" /> by{" "}
            <span className="text-white font-semibold">Md. Nayem Islam</span>
          </p>

          <button
            onClick={scrollToTop}
            className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/4 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 transition"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
