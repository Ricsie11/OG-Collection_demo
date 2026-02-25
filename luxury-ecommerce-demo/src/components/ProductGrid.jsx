import { SNEAKERS } from "../data/mockData";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  return (
    <section
      id="collection"
      className="w-full bg-background px-6 py-24 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-sm tracking-[0.3em] text-primary uppercase mb-4">
              Curated Selection
            </h2>
            <h3 className="text-4xl md:text-5xl font-display uppercase font-light text-white">
              The <span className="font-bold italic">Collection</span>
            </h3>
          </div>

          <div className="flex gap-4 text-sm font-medium tracking-widest uppercase">
            <button className="text-white border-b-2 border-white pb-1">
              All
            </button>
            <button className="text-gray-500 hover:text-white transition-colors pb-1">
              High-Top
            </button>
            <button className="text-gray-500 hover:text-white transition-colors pb-1">
              Low-Top
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {SNEAKERS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
