import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import SideDrawer from "./components/SideDrawer";
import CartDrawer from "./components/CartDrawer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import { ArrowUpRight } from "lucide-react";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-white selection:text-black">
            <Navbar onOpenMenu={() => setIsMenuOpen(true)} />

            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
              </Routes>
            </main>

            <footer className="w-full bg-black border-t border-white/10 py-12 px-6 md:px-12 lg:px-24">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
                <div>
                  <h2 className="text-3xl font-display font-light uppercase tracking-tighter text-white mb-6">
                    Epic OG <span className="font-bold italic">Clc.</span>
                  </h2>
                  <p className="text-sm text-gray-400 max-w-sm mb-8">
                    Curating the finest luxury footwear for the modern
                    aficionado. Elevate your aesthetic with our exclusive
                    collection.
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="p-3 border border-white/20 hover:border-white text-white transition-colors rounded-full group"
                    >
                      <ArrowUpRight
                        size={20}
                        className="group-hover:rotate-45 transition-transform"
                      />
                    </a>
                  </div>
                </div>

                <div className="flex gap-16 text-sm uppercase tracking-widest text-gray-400">
                  <div className="flex flex-col gap-4">
                    <a href="#" className="hover:text-white transition-colors">
                      Shop
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                      About
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                      Contact
                    </a>
                  </div>
                  <div className="flex flex-col gap-4">
                    <a href="#" className="hover:text-white transition-colors">
                      Instagram
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                      Twitter
                    </a>
                    <a href="#" className="hover:text-white transition-colors">
                      Tiktok
                    </a>
                  </div>
                </div>
              </div>

              <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-600 uppercase">
                <p>© 2026 Epic OG Collection. All rights reserved.</p>
                <div className="flex gap-6">
                  <a href="#" className="hover:text-gray-400 transition-colors">
                    Privacy Policy
                  </a>
                  <a href="#" className="hover:text-gray-400 transition-colors">
                    Terms of Service
                  </a>
                </div>
              </div>
            </footer>

            {/* Global Overlays */}
            <SideDrawer
              isOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
            />
            <CartDrawer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
