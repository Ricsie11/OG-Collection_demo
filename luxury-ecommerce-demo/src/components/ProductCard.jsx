import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

export default function ProductCard({ product, index }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Format Nigerian Naira
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!user) {
      // Redirect to login if user is not authenticated
      navigate("/login");
    } else {
      addToCart(product);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex flex-col gap-4"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-accent/30 rounded-sm">
        {product.isNewArrival && (
          <div className="absolute top-4 left-4 z-20 px-2 py-1 bg-white text-black text-[10px] uppercase tracking-widest font-bold">
            New
          </div>
        )}
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700"
        />

        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
          <button
            onClick={handleAddToCart}
            className="translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 bg-white text-black px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-gray-200"
          >
            <Plus size={16} /> Quick Add
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-display text-lg tracking-wide text-white">
            {product.name}
          </h3>
          <p className="text-white font-medium">{formatPrice(product.price)}</p>
        </div>
        <p className="text-sm text-gray-400 capitalize">{product.category}</p>
      </div>
    </motion.div>
  );
}
