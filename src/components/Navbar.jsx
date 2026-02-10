import { useState } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "Projects", to: "projects" },
    { name: "About", to: "about" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <>
      {/* Toggle Button - Added data-scroll-fixed to stop it from moving with Locomotive */}
      <div className="fixed top-5 right-5 z-[999]" data-scroll-fixed> 
        <button
          onClick={() => setOpen(!open)}
          className="p-3 bg-gradient-to-r from-green-400 to-cyan-400 text-black rounded-full shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
        >
          {open ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-[280px] bg-[#050505] shadow-[10px_0_30px_rgba(0,0,0,0.8)] z-[998] transform transition-transform duration-500 ease-in-out border-r border-white/10 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8 pt-24">
          <h2 className="text-2xl font-black bg-gradient-to-r from-green-400 to-cyan-400 text-transparent bg-clip-text mb-10 border-b border-white/10 pb-4 tracking-tighter">
            MY PORTFOLIO
          </h2>

          <ul className="space-y-4">
            {navLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  spy={true}
                  smooth={true}
                  offset={0} 
                  duration={800}
                  onClick={() => setOpen(false)}
                  className="text-lg text-gray-300 font-semibold hover:text-cyan-400 transition-all cursor-pointer block py-2 hover:pl-3 border-l-2 border-transparent hover:border-cyan-400"
                  activeClass="text-cyan-400 border-cyan-400 pl-3 bg-white/5"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-white/5 pt-4">
            <p className="text-gray-600 text-[10px] uppercase tracking-widest font-bold">
              © 2026 PARTH PARMAR
            </p>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[997] transition-opacity duration-500"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
}

export default Navbar;