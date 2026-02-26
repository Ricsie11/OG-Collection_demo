import { ShoppingBag, Menu, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar({ onOpenMenu }) {
  const { cartCount, setIsCartOpen } = useCart();
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur-md border-b border-white/10 transition-colors duration-300">
      <div className="flex items-center">
        <button
          onClick={onOpenMenu}
          className="p-2 -ml-2 text-white hover:text-gray-300 transition-colors"
          aria-label="Open Menu"
        >
          <Menu size={24} />
        </button>
      </div>

      <div className="flex-1 text-center">
        <Link
          to="/"
          className="text-xl font-bold tracking-[0.2em] text-white hover:opacity-80 transition-opacity"
        >
          EPIC OG CLC.
        </Link>
      </div>

      <div className="flex items-center justify-end gap-2 md:gap-4">
        {user ? (
          <span className="text-[10px] md:text-xs uppercase tracking-widest text-gray-300 font-medium">
           Welcome, {user.name}!
          </span>
        ) : (
          <Link
            to="/login"
            aria-label="Login"
            className="p-2 text-white hover:text-gray-300 transition-colors"
          >
            <User size={20} />
          </Link>
        )}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 -mr-2 text-white hover:text-gray-300 transition-colors group"
          aria-label="Open Cart"
        >
          <ShoppingBag size={24} />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-[10px] font-bold text-black bg-white rounded-full group-hover:scale-110 transition-transform">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
