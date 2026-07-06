import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    "About",
    "Skills",
    "Education",
    "Projects",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/70 backdrop-blur-md z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-5">

        <h1 className="text-2xl font-bold text-blue-400">
        Md Noorshad
        </h1>

        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-blue-400 duration-300"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/resume.pdf"
          download
          className="hidden md:block bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-xl"
        >
          Resume
        </a>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-slate-900">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block p-4 border-b border-slate-800 hover:bg-slate-800"
            >
              {item}
            </a>
          ))}

          <a
            href="/resume.pdf"
            download
            className="block p-4 bg-blue-500 text-center"
          >
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;