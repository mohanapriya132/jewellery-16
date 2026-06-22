import { adminReviews, reviewStatusColors } from "../../data/adminData";
import StarRating from "../../components/StarRating";

export default function AdminReviews() {
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-obsidian mb-8">Reviews</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-obsidian/10 p-6">
          <p className="text-[10px] tracking-widest uppercase text-obsidian/40 font-body mb-1">Total Reviews</p>
          <p className="font-display text-3xl font-light text-obsidian">{adminReviews.length}</p>
        </div>
        <div className="bg-white border border-obsidian/10 p-6">
          <p className="text-[10px] tracking-widest uppercase text-obsidian/40 font-body mb-1">Pending</p>
          <p className="font-display text-3xl font-light text-gold">
            {adminReviews.filter((r) => r.status === "Pending").length}
          </p>
        </div>
        <div className="bg-white border border-obsidian/10 p-6">
          <p className="text-[10px] tracking-widest uppercase text-obsidian/40 font-body mb-1">Approved</p>
          <p className="font-display text-3xl font-light text-obsidian">
            {adminReviews.filter((r) => r.status === "Approved").length}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {adminReviews.map((review) => (
          <div key={review.id} className="bg-white border border-obsidian/10 p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-3">
              <div>
                <h3 className="font-body font-medium text-obsidian">{review.product}</h3>
                <p className="text-sm font-body text-obsidian/50">{review.author} · {review.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <StarRating rating={review.rating} />
                <span className={`text-[10px] tracking-widest uppercase px-2 py-1 font-body ${reviewStatusColors[review.status]}`}>
                  {review.status}
                </span>
              </div>
            </div>
            <p className="text-sm font-body text-obsidian/70 leading-relaxed">{review.text}</p>
            {review.status === "Pending" && (
              <div className="flex gap-2 mt-4">
                <button className="text-[10px] tracking-widest uppercase px-4 py-2 bg-green-800 text-white font-body hover:bg-green-900 transition-colors">
                  Approve
                </button>
                <button className="text-[10px] tracking-widest uppercase px-4 py-2 border border-red-300 text-red-700 font-body hover:bg-red-50 transition-colors">
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
