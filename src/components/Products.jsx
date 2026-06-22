import { useState } from "react";
import { Link } from "react-router-dom";
import { products, badgeColor } from "../data/products";

const filters = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];

export default function Products() {
  const [active, setActive] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const filtered = active === "All" ? products : products.filter((p) => p.tag === active);

  const toggleWish = (id) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section className="bg-mist py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[10px] tracking-widest3 text-gold uppercase font-body font-light mb-3">Handpicked</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-obsidian mb-4">Featured Pieces</h2>
          <div className="divider-gold" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`text-[10px] tracking-widest uppercase px-6 py-2.5 transition-all duration-300 font-body ${
                active === f
                  ? "bg-obsidian text-ivory border border-obsidian"
                  : "border border-obsidian/20 text-slate hover:border-gold hover:text-gold"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
          {filtered.map((product) => (
            <div key={product.id} className="group bg-white relative flex flex-col">
              {/* Image — clicking navigates to product detail */}
              <Link to={`/product/${product.id}`} className="block">
                <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Badge */}
                  <span className={`absolute top-3 left-3 text-[9px] tracking-widest uppercase px-2.5 py-1 font-body font-medium ${badgeColor[product.badge]}`}>
                    {product.badge}
                  </span>
                  {/* Wishlist */}
                  <button
                    onClick={(e) => { e.preventDefault(); toggleWish(product.id); }}
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-white transition-colors"
                  >
                    <svg
                      className={`w-4 h-4 transition-colors ${wishlist.includes(product.id) ? "fill-gold text-gold" : "fill-none text-slate"}`}
                      stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                  {/* View Details overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-obsidian/90 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-center">
                    <span className="text-[10px] tracking-widest uppercase text-gold-light font-body">View Details</span>
                  </div>
                </div>
              </Link>

              {/* Info */}
              <div className="p-4 flex flex-col flex-1">
                <p className="text-[9px] tracking-widest uppercase text-gold/70 font-body mb-1">{product.category}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-display text-lg font-light text-obsidian leading-tight mb-2 hover:text-gold transition-colors">
                    {product.name}
                  </h3>
                </Link>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className={`w-3 h-3 ${i < product.rating ? "fill-gold text-gold" : "fill-none text-slate/30"}`} viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                  <span className="text-[9px] text-slate/50 font-body ml-1">({product.reviews})</span>
                </div>
                {/* Price */}
                <div className="flex items-center gap-2 mt-auto">
                  <span className="font-body font-medium text-obsidian text-sm">{product.price}</span>
                  {product.original && (
                    <span className="font-body text-xs text-slate/40 line-through">{product.original}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="border border-obsidian/30 text-obsidian text-xs tracking-widest uppercase px-12 py-4 hover:bg-obsidian hover:text-ivory transition-all duration-300 font-body">
            View All Pieces
          </button>
        </div>
      </div>
    </section>
  );
}
