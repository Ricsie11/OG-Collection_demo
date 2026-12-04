import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LINKS = [
  { name: "Collection", count: "54" },
  { name: "New Arrivals", count: "12" },
  { name: "Exclusives", count: "08" },
  { name: "Accessories", count: "24" },
  { name: "About Brand", count: null },
  { name: "Contact", count: null },
];

export default function SideDrawer({ isOpen, onClose }) {
  const { user, logout } = useAuth();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 z-50 w-full max-w-md bg-accent/95 backdrop-blur-xl border-r border-white/10 p-8 md:p-12 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-xl font-bold tracking-[0.2em] text-white">
                EPIC OG.
              </span>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Close Menu"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 flex flex-col">
              <nav className="flex flex-col gap-6">
                {LINKS.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href="#"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    onClick={onClose}
                    className="group flex items-center justify-between text-3xl md:text-3xl font-display font-light text-gray-400 hover:text-white transition-colors uppercase tracking-tight"
                  >
                    <span className="group-hover:translate-x-4 transition-transform duration-300">
                      {link.name}
                    </span>
                    {link.count && (
                      <span className="text-sm font-sans tracking-widest text-gray-600 group-hover:text-gray-300 transition-colors">
                        ({link.count})
                      </span>
                    )}
                  </motion.a>
                ))}
              </nav>

              <div className="flex flex-col gap-4 border-t border-white/10 pt-8 mt-auto">
                {user ? (
                  <button
                    onClick={() => {
                      logout();
                      onClose();
                    }}
                    className="text-left text-lg font-display uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
                  >
                    Log Out ({user.name})
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={onClose}
                    className="text-lg font-display uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
                  >
                    Sign In / Register
                  </Link>
                )}
              </div>

              <div className="mt-8 pt-8 border-t border-white/10 flex flex-col gap-4 text-sm text-gray-500 uppercase tracking-widest mb-8">
                <a href="#" className="hover:text-white transition-colors">
                  Instagram
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Twitter
                </a>
                <span className="mt-4 text-xs text-gray-600">
                  © 2026 Epic OG Collection
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
