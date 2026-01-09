import React, { useEffect } from "react";
import useMenuStore from "../../store/menuStore";
import ProductCard from "../../components/productCard";

export default function MenuPage() {
  const menuItems = useMenuStore((state) => state.menuItems);
  const isLoading = useMenuStore((state) => state.isLoading);

  useEffect(() => {
    useMenuStore.getState().fetchMenuItems();
  }, []);

  // ensure it's always an array (prevents .map crash)
  const items = Array.isArray(menuItems) ? menuItems : [];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      {/* glow background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute top-16 left-[10%] h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-[8%] h-[420px] w-[420px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200 ring-1 ring-white/10">
              🍽️ Ralahami.lk
              <span className="text-slate-400">•</span>
              <span className="text-emerald-300">
                {isLoading ? "Loading..." : `${items.length} items`}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
              Menu
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Choose your favorites and order fast.
            </p>
          </div>

          {/* small action (optional UI only) */}
          <div className="flex items-center gap-2">
            <button className="rounded-2xl bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/10 hover:bg-white/15">
              View Specials
            </button>
            <button className="rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-extrabold text-slate-950 hover:bg-emerald-400">
              Order Now
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="mt-8">
          {isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10"
                >
                  <div className="h-52 w-full animate-pulse bg-white/10" />
                  <div className="space-y-3 p-5">
                    <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
                    <div className="h-4 w-1/3 animate-pulse rounded bg-white/10" />
                    <div className="h-12 w-full animate-pulse rounded-2xl bg-white/10" />
                  </div>
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-3xl bg-white/5 p-10 text-center ring-1 ring-white/10">
              <p className="text-lg font-extrabold">No menu items yet</p>
              <p className="mt-2 text-sm text-slate-300">
                Add products from the admin panel to show them here.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
