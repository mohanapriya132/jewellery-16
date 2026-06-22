import { products, badgeColor } from "../../data/products";

export default function AdminProducts() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h2 className="font-display text-3xl font-light text-obsidian">Products</h2>
        <button className="bg-obsidian text-gold text-xs tracking-widest uppercase px-6 py-3 font-body hover:bg-gold hover:text-obsidian transition-colors">
          Add Product
        </button>
      </div>

      <div className="bg-white border border-obsidian/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-obsidian/10 bg-mist/50">
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Product</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Category</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Price</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">SKU</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Badge</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Reviews</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-obsidian/5 hover:bg-mist/30 transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover flex-shrink-0" />
                    <span className="font-body text-obsidian">{product.name}</span>
                  </div>
                </td>
                <td className="py-4 px-4 font-body text-obsidian/70">{product.category}</td>
                <td className="py-4 px-4 font-body font-medium text-obsidian">{product.price}</td>
                <td className="py-4 px-4 font-body text-obsidian/50 text-xs">{product.sku}</td>
                <td className="py-4 px-4">
                  <span className={`text-[9px] tracking-widest uppercase px-2 py-1 font-body ${badgeColor[product.badge]}`}>
                    {product.badge}
                  </span>
                </td>
                <td className="py-4 px-4 font-body text-obsidian/70">{product.reviews}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
