import { Link, useLocation } from "react-router-dom";
import { Search, Heart, ShoppingBag, User } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "Archives", path: "/" },
    { name: "Collections", path: "/collections" },
    { name: "About", path: "/about" },
    { name: "Journal", path: "/journal" },
    { name: "Inquiry", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b-[0.5px] border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-5 flex justify-between items-center transition-all">
        <Link to="/" className="text-xl font-display font-medium tracking-tight text-stone-900 lowercase">
          meow meow
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[10px] uppercase tracking-widest transition-colors ${
                location.pathname === link.path
                  ? "text-stone-900 border-b-[0.5px] border-stone-900 pb-0.5"
                  : "text-stone-400 hover:text-stone-900"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <button className="text-stone-800 hover:text-stone-400 transition-colors">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="hidden sm:block text-stone-800 hover:text-stone-400 transition-colors">
            <Heart size={20} strokeWidth={1.5} />
          </button>
          <button className="text-stone-800 hover:text-stone-400 transition-colors">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
          <button className="text-stone-800 hover:text-stone-400 transition-colors">
            <User size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
