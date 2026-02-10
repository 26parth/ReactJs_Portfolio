import { useState } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react"; // Icons import kiye hain

function Navbar() {
  const [open, setOpen] = useState(false);

  // Nav links ka array taaki code clean rahe
  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <>
      {/* --- Toggle Button (Right Side par fixed) --- */}
      <div className="fixed top-5 right-5 z-[60]">
        <button
          onClick={() => setOpen(!open)}
          /* Color change: Green-to-Cyan Gradient Button */
          className="p-2 bg-gradient-to-r from-green-400 to-cyan-400 text-black rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
        >
          {/* Agar open hai toh Cross dikhega, nahi toh Menu (3 lines) */}
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* --- Sidebar (Left side se aayega) --- */}
      <div
        /* Color change: bg-[#0d0d0d] ko pure bg-black ya dark gray kiya */
        className={`fixed top-0 left-0 h-full w-[280px] bg-[#0a0a0a] shadow-2xl z-50 transform transition-transform duration-500 ease-in-out border-r border-white/10 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8 pt-20">
          {/* Heading color: Hero jaisa Green gradient text */}
          <h2 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 text-transparent bg-clip-text mb-10 border-b border-white/10 pb-4">
            My Portfolio
          </h2>

          <ul className="space-y-6">
            {navLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  smooth={true}
                  duration={500}
                  onClick={() => setOpen(false)} // Click karte hi sidebar band ho jaye
                  /* Hover color: Cyan-400 changed for consistency */
                  className="text-xl text-white font-medium hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-auto text-gray-500 text-sm">
            © 2026 My Project
          </p>
        </div>
      </div>

      {/* --- Overlay (Jab sidebar khule toh baaki screen dark ho jaye) --- */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
}

export default Navbar;