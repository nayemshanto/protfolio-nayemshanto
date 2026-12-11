
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "Home",
    "about",
    "skills",
    "projects",
    "Experience",
    "contact",
  ];

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[70vw] z-50 glass rounded-lg ">
  <div className="px-6 py-4 flex justify-between items-center">

        <a href="#home" className="text-2xl font-bold gradient-text">
          nayem
        </a>

        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white hover:text-blue-500 transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-700 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-5 p-6 glass">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-white hover:text-yellow-500 transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
