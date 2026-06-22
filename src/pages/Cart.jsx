import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

export default function Cart() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />

      <div className="bg-obsidian pt-28 pb-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[10px] tracking-widest3 text-gold uppercase font-body mb-3">Your Selection</p>
          <h1 className="font-display text-4xl md:text-5xl font-light text-ivory mb-4">Shopping Bag</h1>
          <div className="divider-gold" />
        </div>
      </div>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          {cartItems.length === 0 ? (
            <div className="text-center py-20">
              <svg className="w-16 h-16 text-gold/30 mx-auto mb-6" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <h2 className="font-display text-2xl font-light text-obsidian mb-3">Your bag is empty</h2>
              <p className="font-body text-sm text-obsidian/50 mb-8">Discover our curated collection of fine jewellery.</p>
              <Link
                to="/"
                className="inline-block bg-obsidian text-gold text-xs tracking-widest uppercase px-8 py-3 font-body hover:bg-gold hover:text-obsidian transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-10">
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.size ?? "default"}`}
                    className="bg-white border border-obsidian/5 p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center"
                  >
                    <Link to={item.id.startsWith("custom-") ? "/custom-jewelry" : `/product/${item.id}`} className="flex-shrink-0 w-24 h-28 sm:w-28 sm:h-32 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] tracking-widest uppercase text-gold/70 font-body mb-1">{item.category}</p>
                      <Link to={item.id.startsWith("custom-") ? "/custom-jewelry" : `/product/${item.id}`}>
                        <h3 className="font-display text-xl font-light text-obsidian hover:text-gold transition-colors">{item.name}</h3>
                      </Link>
                      {item.size && (
                        <p className="text-xs font-body text-obsidian/50 mt-1">Size: {item.size}</p>
                      )}
                      <p className="font-body font-medium text-obsidian mt-2">{item.price}</p>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="flex items-center border border-obsidian/20">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                          disabled={item.quantity <= 1}
                          className="w-9 h-9 flex items-center justify-center text-obsidian/60 hover:text-gold disabled:opacity-30 transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-10 text-center text-sm font-body text-obsidian">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                          className="w-9 h-9 flex items-center justify-center text-obsidian/60 hover:text-gold transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-body font-medium text-obsidian text-sm">
                          {formatPrice(item.priceNum * item.quantity)}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.id, item.size)}
                          className="text-[10px] tracking-widest uppercase text-obsidian/40 hover:text-red-700 font-body mt-1 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-obsidian/10 p-6 sm:p-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-body text-obsidian/60">Subtotal</span>
                  <span className="font-display text-2xl font-light text-obsidian">{formatPrice(cartTotal)}</span>
                </div>
                <p className="text-xs font-body text-obsidian/40 mb-6">Shipping and taxes calculated at checkout.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 bg-obsidian text-gold text-xs tracking-widest uppercase py-4 font-body hover:bg-gold hover:text-obsidian transition-colors">
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={clearCart}
                    className="flex-1 border border-obsidian/20 text-xs tracking-widest uppercase py-4 font-body text-obsidian/60 hover:border-red-300 hover:text-red-700 transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
