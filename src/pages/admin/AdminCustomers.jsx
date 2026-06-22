import { adminCustomers } from "../../data/adminData";
import { formatPrice } from "../../utils/formatPrice";

export default function AdminCustomers() {
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-obsidian mb-8">Customers</h2>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-obsidian/10 p-6">
          <p className="text-[10px] tracking-widest uppercase text-obsidian/40 font-body mb-1">Total Customers</p>
          <p className="font-display text-3xl font-light text-obsidian">{adminCustomers.length}</p>
        </div>
        <div className="bg-white border border-obsidian/10 p-6">
          <p className="text-[10px] tracking-widest uppercase text-obsidian/40 font-body mb-1">Total Orders</p>
          <p className="font-display text-3xl font-light text-obsidian">
            {adminCustomers.reduce((sum, c) => sum + c.orders, 0)}
          </p>
        </div>
        <div className="bg-white border border-obsidian/10 p-6">
          <p className="text-[10px] tracking-widest uppercase text-obsidian/40 font-body mb-1">Total Spent</p>
          <p className="font-display text-3xl font-light text-gold">
            {formatPrice(adminCustomers.reduce((sum, c) => sum + c.spent, 0))}
          </p>
        </div>
      </div>

      <div className="bg-white border border-obsidian/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-obsidian/10 bg-mist/50">
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Name</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Email</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Phone</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Orders</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Total Spent</th>
              <th className="text-left py-4 px-4 text-[10px] tracking-widest uppercase text-obsidian/40 font-body">Joined</th>
            </tr>
          </thead>
          <tbody>
            {adminCustomers.map((customer) => (
              <tr key={customer.id} className="border-b border-obsidian/5 hover:bg-mist/30 transition-colors">
                <td className="py-4 px-4 font-body font-medium text-obsidian">{customer.name}</td>
                <td className="py-4 px-4 font-body text-obsidian/70">{customer.email}</td>
                <td className="py-4 px-4 font-body text-obsidian/50">{customer.phone}</td>
                <td className="py-4 px-4 font-body text-obsidian">{customer.orders}</td>
                <td className="py-4 px-4 font-body font-medium text-obsidian">{formatPrice(customer.spent)}</td>
                <td className="py-4 px-4 font-body text-obsidian/50">{customer.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
