import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed w-full bg-white/70 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold font-['Playfair_Display'] text-[var(--gold)]">
          Miri Makeup & Hair
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          <a href="#about" className="hover:text-[var(--gold)] transition">
            About
          </a>
          <a href="#services" className="hover:text-[var(--gold)] transition">
            Services
          </a>
          <a href="#gallery" className="hover:text-[var(--gold)] transition">
            Gallery
          </a>
          <a href="#contact" className="hover:text-[var(--gold)] transition">
            Contact
          </a>
        </div>

        <a
          href="tel:+393381940160"
          className="hidden md:inline-block px-4 py-2 rounded-full bg-[var(--gold)] text-white text-sm font-medium"
        >
          Call Now
        </a>

        {/* Mobile Hamburger Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 flex flex-col gap-1.5 rounded-lg hover:bg-gray-100 transition"
          aria-label="Toggle menu"
        >
          <motion.span
            className="w-6 h-1 bg-[var(--gold)] block rounded"
            animate={isOpen ? { rotate: 45, y: 12 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-1 bg-[var(--gold)] block rounded"
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-1 bg-[var(--gold)] block rounded"
            animate={isOpen ? { rotate: -45, y: -12 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t shadow-lg"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              <a
                href="#about"
                onClick={closeMenu}
                className="py-2 px-4 hover:bg-[#fdfaf7] rounded-lg transition"
              >
                About
              </a>
              <a
                href="#services"
                onClick={closeMenu}
                className="py-2 px-4 hover:bg-[#fdfaf7] rounded-lg transition"
              >
                Services
              </a>
              <a
                href="#gallery"
                onClick={closeMenu}
                className="py-2 px-4 hover:bg-[#fdfaf7] rounded-lg transition"
              >
                Gallery
              </a>
              <a
                href="#contact"
                onClick={closeMenu}
                className="py-2 px-4 hover:bg-[#fdfaf7] rounded-lg transition"
              >
                Contact
              </a>
              <a
                href="tel:+393381940160"
                onClick={closeMenu}
                className="py-2 px-4 rounded-full bg-[var(--gold)] text-white text-sm font-medium text-center"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
