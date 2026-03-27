import { Link } from "@tanstack/react-router";
import { Dumbbell, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "PRICING", to: "/#pricing" },
  { label: "TRAINERS", to: "/#trainers" },
  { label: "GALLERY", to: "/#gallery" },
  { label: "REVIEWS", to: "/reviews" },
  { label: "CONTACT", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-gym rounded-sm flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-white tracking-wider">
              SCULPT GYM
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.to}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className="font-display text-sm font-semibold text-muted-foreground hover:text-white transition-colors tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#pricing"
              data-ocid="nav.join_now.button"
              className="inline-block bg-red-gym hover:bg-red-gym-dark text-white font-display font-bold text-sm tracking-widest px-5 py-2 transition-colors"
            >
              JOIN NOW
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
            data-ocid="nav.mobile_menu.toggle"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.to}
                  onClick={() => setOpen(false)}
                  className="font-display text-base font-semibold text-muted-foreground hover:text-white transition-colors tracking-wider"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                data-ocid="nav.mobile_join.button"
                className="bg-red-gym text-white font-display font-bold text-sm tracking-widest px-5 py-2 text-center"
                onClick={() => {
                  setOpen(false);
                  window.location.hash = "pricing";
                }}
              >
                JOIN NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
