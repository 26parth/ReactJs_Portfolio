import { useState } from "react";
import { Link } from "react-scroll";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-[#40d64d] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold bg-clip-text text-shadow-white text-amber-100">
          My Project
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-lg font-medium text-white">
          {["home", "about", "projects", "contact"].map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={500}
              className="cursor-pointer relative group transition duration-300"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_10px_#00ffff]"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-cyan-400 focus:outline-none drop-shadow-[0_0_10px_#00ffff]"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0d0d0d] text-center py-4 space-y-4">
          {["home", "about", "projects", "contact"].map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={500}
              onClick={() => setOpen(false)}
              className="block text-lg font-semibold text-white hover:text-cyan-400 transition duration-300"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
