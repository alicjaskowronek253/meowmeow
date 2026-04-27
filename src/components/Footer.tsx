import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="w-full py-16 px-6 md:px-12 bg-white border-t-[0.5px] border-outline-variant">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        <div className="space-y-4">
          <div className="text-lg font-display font-medium lowercase tracking-tighter text-stone-900">
            meow meow
          </div>
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-light text-stone-400 block">
            © 2024 — A Quiet Luxury Curation
          </span>
        </div>
        
        <div className="flex flex-wrap gap-x-12 gap-y-4">
          {["Instagram", "Pinterest", "Are.na", "Terms"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-[10px] uppercase tracking-[0.2em] font-medium text-stone-500 hover:text-stone-900 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
