import { adminOrders, orderStatusColors } from "../../data/adminData";
import { formatPrice } from "../../utils/formatPrice";

export default function AdminOrders() {
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-obsidian mb-8">Orders</h2>

      <div className="bg-white border border-obsidian/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="border-b border-obsidian/10 bg-mist/50">
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Order ID</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Customer</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Product</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Amount</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Date</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Status</th>
            </tr>
          </thead>
          <tbody>
            {adminOrders.map((order) => (
              <tr key={order.id} className="border-b border-obsidian/5 hover:bg-mist/30 transition-colors">
                <td className="py-4 px-4 font-body font-medium text-obsidian">{order.id}</td>
                <td className="py-4 px-4">
                  <div className="font-body text-obsidian">{order.customer}</div>
                  <div className="text-xs text-obsidian/40">{order.email}</div>
                </td>
                <td className="py-4 px-4 font-body text-obsidian/70">{order.product}</td>
                <td className="py-4 px-4 font-body font-medium text-obsidian">{formatPrice(order.amount)}</td>
                <td className="py-4 px-4 font-body text-obsidian/50">{order.date}</td>
                <td className="py-4 px-4">
                  <span className={`text-[10px] tracking-widest uppercase px-2 py-1 font-body ${orderStatusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
