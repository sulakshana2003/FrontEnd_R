import React from "react";

export default function ProductCard({ product }) {
  const name = product.name;
  const price = product.price;
  const image =
    product.images && product.images.length > 0 ? product.images[0] : null;

  const isVeg = product.isVeg;
  const prepTimeMinutes = product.prepTimeMinutes;
  const taxRate = product.taxRate;
  const tags = product.tags || [];
  const dailySpecial = product.dailySpecial;

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 ring-1 ring-white/10 backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
      {/* Image */}
      <div className="relative">
        {image ? (
          <>
            <img
              src={image}
              alt={name}
              className="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
            {/* gradient overlay for nicer text contrast */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </>
        ) : (
          <div className="flex h-52 w-full items-center justify-center bg-white/5 text-slate-400">
            No Image
          </div>
        )}

        {/* Top badges */}
        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
          {dailySpecial && (
            <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-200 ring-1 ring-amber-500/30">
              ⭐ Daily Special
            </span>
          )}

          {isVeg !== undefined && (
            <span
              className={`rounded-full px-3 py-1 text-xs font-extrabold ring-1 ${
                isVeg
                  ? "bg-emerald-500/15 text-emerald-200 ring-emerald-500/30"
                  : "bg-rose-500/15 text-rose-200 ring-rose-500/30"
              }`}
            >
              {isVeg ? "🥬 Veg" : "🍗 Non-veg"}
            </span>
          )}
        </div>

        {/* Bottom quick info */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          {prepTimeMinutes ? (
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/10">
              ⏱ {prepTimeMinutes} mins
            </span>
          ) : (
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-300 ring-1 ring-white/10">
              ⏱ Fast
            </span>
          )}

          {taxRate !== undefined && (
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/10">
              Tax {(taxRate * 100).toFixed(0)}%
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="line-clamp-2 text-base font-extrabold tracking-tight text-slate-100">
            {name}
          </h2>

          <div className="shrink-0 text-right">
            <p className="text-xs font-semibold text-slate-400">Price</p>
            <p className="text-lg font-extrabold text-emerald-300">
              Rs. {Number(price || 0).toLocaleString()}
            </p>
          </div>
        </div>

        {/* tags */}
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.slice(0, 5).map((tag, index) => (
              <span
                key={index}
                className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/10"
              >
                #{tag}
              </span>
            ))}
            {tags.length > 5 && (
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300 ring-1 ring-white/10">
                +{tags.length - 5}
              </span>
            )}
          </div>
        )}

        {/* divider */}
        <div className="my-5 h-px w-full bg-white/10" />

        {/* actions */}
        <div className="flex items-center gap-3">
          <button className="inline-flex flex-1 items-center justify-center rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/10 transition hover:bg-emerald-400">
            Add to cart
          </button>

          <button
            className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
            aria-label="View details"
            title="View details"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
