// src/pages/Home.jsx
import React from "react";

export default function HomePage() {
  const categories = [
    { name: "Rice & Curry", desc: "Classic Sri Lankan plates", icon: "🍛" },
    { name: "Kottu", desc: "Hot & spicy street favorite", icon: "🔥" },
    { name: "Seafood", desc: "Fresh from the coast", icon: "🦐" },
    { name: "Beverages", desc: "Cool drinks & desserts", icon: "🥤" },
  ];

  const popular = [
    { name: "Chicken Kottu", price: "Rs. 1,450", tag: "Best Seller" },
    { name: "Seafood Fried Rice", price: "Rs. 1,750", tag: "Hot" },
    { name: "Lamprais Special", price: "Rs. 1,950", tag: "Chef Pick" },
    { name: "Faluda", price: "Rs. 650", tag: "Sweet" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -top-24 left-[15%] h-[380px] w-[380px] rounded-full bg-fuchsia-500/15 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="relative z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/10">
              🍽️
            </div>
            <div>
              <p className="text-lg font-semibold leading-none">Ralahami.lk</p>
              <p className="text-xs text-slate-400">Fresh • Fast • Local</p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a className="hover:text-white" href="#menu">
              Menu
            </a>
            <a className="hover:text-white" href="#specials">
              Specials
            </a>
            <a className="hover:text-white" href="#reviews">
              Reviews
            </a>
            <a className="hover:text-white" href="#contact">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-slate-100 ring-1 ring-white/10 hover:bg-white/15 md:inline-flex">
              Sign in
            </button>
            <button className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
              Order Now
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-10 pt-8 md:grid-cols-2 md:pt-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200 ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Online ordering • Pickup • Delivery
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
              Authentic Sri Lankan food,
              <span className="text-emerald-400"> made fresh</span> for you.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Explore our menu, choose your favorites, and get your meal
              delivered fast. Perfect for lunch, dinner, and late-night
              cravings.
            </p>

            {/* Search */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                <span className="text-slate-400">🔎</span>
                <input
                  className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
                  placeholder="Search: kottu, rice, seafood..."
                />
              </div>
              <button className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
                Search
              </button>
            </div>

            {/* CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-200">
                Browse Menu
              </button>
              <button className="rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/15">
                See Today’s Specials
              </button>

              <div className="ml-0 flex items-center gap-3 text-xs text-slate-400 sm:ml-2">
                <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10">
                  ⭐ 4.8/5
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10">
                  ⏱️ 25–40 min
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/10">
                  📍 Sri Lanka
                </span>
              </div>
            </div>
          </div>

          {/* Hero Card */}
          <div className="relative">
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Popular right now</p>
                <p className="text-xs text-slate-400">Updated today</p>
              </div>

              <div className="mt-4 grid gap-3">
                {popular.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 hover:bg-white/10"
                  >
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.tag}</p>
                    </div>
                    <div className="text-sm font-bold text-emerald-400">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-500/15 to-fuchsia-500/10 px-4 py-3 ring-1 ring-white/10">
                <p className="text-sm font-semibold">Free delivery</p>
                <p className="text-xs text-slate-300">
                  On orders above Rs. 4,000 (selected areas)
                </p>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -right-4 -top-6 hidden rounded-2xl bg-white/10 px-4 py-3 text-xs text-slate-200 ring-1 ring-white/10 backdrop-blur md:block">
              🔥 Spicy level controls
            </div>
            <div className="absolute -left-4 bottom-6 hidden rounded-2xl bg-white/10 px-4 py-3 text-xs text-slate-200 ring-1 ring-white/10 backdrop-blur md:block">
              ✅ Veg & allergen labels
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="menu" className="relative z-10">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Explore categories</h2>
              <p className="mt-1 text-sm text-slate-400">
                Pick what you feel like today.
              </p>
            </div>
            <button className="hidden rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/10 hover:bg-white/15 sm:inline-flex">
              View all
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <div
                key={c.name}
                className="group rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                    <span className="text-xl">{c.icon}</span>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-slate-200">
                    →
                  </span>
                </div>
                <p className="mt-4 text-base font-semibold">{c.name}</p>
                <p className="mt-1 text-sm text-slate-400">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specials */}
      <section id="specials" className="relative z-10">
        <div className="mx-auto max-w-6xl px-4 pb-12">
          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 md:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="text-2xl font-bold">
                  Today’s specials for quick ordering
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-slate-400">
                  Perfect combos, limited-time offers, and chef picks. Add to
                  cart in one click.
                </p>
              </div>
              <div className="flex gap-3">
                <button className="rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold ring-1 ring-white/10 hover:bg-white/15">
                  View combos
                </button>
                <button className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
                  Add Special
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Lunch Saver",
                  desc: "Rice + curry + drink",
                  meta: "From Rs. 1,990",
                },
                {
                  title: "Spicy Kottu Deal",
                  desc: "Chicken kottu + sauce",
                  meta: "From Rs. 1,590",
                },
                {
                  title: "Family Pack",
                  desc: "4 meals + sides",
                  meta: "From Rs. 6,990",
                },
              ].map((s) => (
                <div
                  key={s.title}
                  className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 hover:bg-white/10"
                >
                  <p className="text-sm font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{s.desc}</p>
                  <p className="mt-4 text-sm font-bold text-emerald-400">
                    {s.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="relative z-10">
        <div className="mx-auto max-w-6xl px-4 pb-12">
          <h2 className="text-2xl font-bold">What customers say</h2>
          <p className="mt-1 text-sm text-slate-400">
            Real feedback from happy orders.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                name: "Nimal",
                text: "Fast delivery and the kottu was amazing. Proper spicy!",
              },
              {
                name: "Shani",
                text: "Great packaging. Love the allergen labels and veg filters.",
              },
              {
                name: "Ruwan",
                text: "Lamprais tasted like homemade. Ordering again for sure.",
              },
            ].map((r) => (
              <div
                key={r.name}
                className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10"
              >
                <p className="text-sm text-slate-300">“{r.text}”</p>
                <p className="mt-4 text-sm font-semibold">{r.name}</p>
                <p className="text-xs text-slate-500">Verified order</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative z-10 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/10">
                  🍽️
                </div>
                <div>
                  <p className="text-lg font-semibold leading-none">
                    Ralahami.lk
                  </p>
                  <p className="text-xs text-slate-400">
                    Authentic Sri Lankan food
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-400">
                Simple ordering. Fresh meals. Delivered with care.
              </p>
            </div>

            <div className="text-sm">
              <p className="font-semibold">Quick Links</p>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  <a className="hover:text-white" href="#menu">
                    Menu
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#specials">
                    Specials
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#reviews">
                    Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-sm">
              <p className="font-semibold">Support</p>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  <a className="hover:text-white" href="#">
                    Help Center
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#">
                    Delivery Areas
                  </a>
                </li>
                <li>
                  <a className="hover:text-white" href="#">
                    Terms & Privacy
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-sm">
              <p className="font-semibold">Contact</p>
              <div className="mt-3 space-y-2 text-slate-400">
                <p>📞 +94 xx xxx xxxx</p>
                <p>📍 Colombo, Sri Lanka</p>
                <p>✉️ support@ralahami.lk</p>
              </div>
              <button className="mt-4 w-full rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
                WhatsApp Order
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Ralahami.lk. All rights reserved.
            </p>
            <p>Built with MERN • Tailwind</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// src/pages/HomeLight.jsx
// import React from "react";

// export default function HomePage() {
//   const categories = [
//     { name: "Rice & Curry", desc: "Sri Lankan classics", icon: "🍛" },
//     { name: "Kottu", desc: "Street-style favorites", icon: "🔥" },
//     { name: "Seafood", desc: "Fresh & flavorful", icon: "🦐" },
//     { name: "Beverages", desc: "Cool drinks & desserts", icon: "🥤" },
//   ];

//   const featured = [
//     {
//       name: "Chicken Kottu",
//       desc: "Spicy, smoky, and filling",
//       price: "Rs. 1,450",
//       badge: "Best seller",
//     },
//     {
//       name: "Seafood Fried Rice",
//       desc: "Loaded with prawns & flavor",
//       price: "Rs. 1,750",
//       badge: "Hot",
//     },
//     {
//       name: "Lamprais Special",
//       desc: "Chef-style, traditional taste",
//       price: "Rs. 1,950",
//       badge: "Chef pick",
//     },
//   ];

//   const steps = [
//     { title: "Choose", desc: "Browse categories and select items." },
//     { title: "Pay", desc: "Cash on delivery or online (later)." },
//     { title: "Enjoy", desc: "Fast delivery, fresh food." },
//   ];

//   return (
//     <div className="min-h-screen bg-white text-slate-900">
//       {/* subtle background */}
//       <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-200/60 blur-3xl" />
//         <div className="absolute -top-24 left-[10%] h-[420px] w-[420px] rounded-full bg-indigo-200/50 blur-3xl" />
//         <div className="absolute top-[20%] right-[8%] h-[360px] w-[360px] rounded-full bg-rose-200/40 blur-3xl" />
//       </div>

//       {/* NAV */}
//       <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur">
//         <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
//           <div className="flex items-center gap-3">
//             <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
//               🍽️
//             </div>
//             <div>
//               <p className="text-lg font-extrabold leading-none">Ralahami.lk</p>
//               <p className="text-xs text-slate-500">Fresh • Fast • Local</p>
//             </div>
//           </div>

//           <nav className="hidden items-center gap-7 text-sm text-slate-600 md:flex">
//             <a className="hover:text-slate-900" href="#menu">
//               Menu
//             </a>
//             <a className="hover:text-slate-900" href="#featured">
//               Featured
//             </a>
//             <a className="hover:text-slate-900" href="#how">
//               How it works
//             </a>
//             <a className="hover:text-slate-900" href="#contact">
//               Contact
//             </a>
//           </nav>

//           <div className="flex items-center gap-3">
//             <button className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 md:inline-flex">
//               Sign in
//             </button>
//             <button className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700">
//               Order Now
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* HERO */}
//       <section className="mx-auto max-w-6xl px-4 pt-10 md:pt-14">
//         <div className="grid items-center gap-10 md:grid-cols-2">
//           <div>
//             <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-emerald-600" />
//               Delivery • Pickup • Dine-in orders
//             </div>

//             <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-5xl">
//               Your favorite Sri Lankan meals,
//               <span className="text-emerald-700"> one click away.</span>
//             </h1>

//             <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
//               Browse the menu, customize spice level, and order fast. Made fresh
//               daily with quality ingredients.
//             </p>

//             {/* Search */}
//             <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//               <div className="flex flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
//                 <span className="text-slate-400">🔎</span>
//                 <input
//                   className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
//                   placeholder="Search: kottu, rice, seafood..."
//                 />
//               </div>
//               <button className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800">
//                 Search
//               </button>
//             </div>

//             {/* CTAs */}
//             <div className="mt-6 flex flex-wrap items-center gap-3">
//               <button className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700">
//                 Browse Menu
//               </button>
//               <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50">
//                 Today’s Specials
//               </button>

//               <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
//                 <span className="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">
//                   ⭐ 4.8/5
//                 </span>
//                 <span className="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">
//                   ⏱️ 25–40 min
//                 </span>
//                 <span className="rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm">
//                   ✅ Veg & allergen labels
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Hero Card (menu preview) */}
//           <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/60">
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-bold">Featured picks</p>
//               <p className="text-xs text-slate-500">Updated today</p>
//             </div>

//             <div className="mt-4 grid gap-3">
//               {featured.map((item) => (
//                 <div
//                   key={item.name}
//                   className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:bg-slate-50"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <div>
//                       <p className="text-sm font-extrabold">{item.name}</p>
//                       <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
//                     </div>
//                     <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
//                       {item.badge}
//                     </span>
//                   </div>

//                   <div className="mt-4 flex items-center justify-between">
//                     <p className="text-sm font-extrabold text-slate-900">
//                       {item.price}
//                     </p>
//                     <button className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800">
//                       Add to cart
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
//               <p className="text-sm font-bold text-emerald-900">
//                 Free delivery offer
//               </p>
//               <p className="mt-1 text-xs text-emerald-900/70">
//                 Orders above Rs. 4,000 (selected areas)
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CATEGORIES */}
//       <section id="menu" className="mx-auto max-w-6xl px-4 py-12">
//         <div className="flex items-end justify-between gap-4">
//           <div>
//             <h2 className="text-2xl font-extrabold">Explore categories</h2>
//             <p className="mt-1 text-sm text-slate-600">
//               Quick picks for every craving.
//             </p>
//           </div>
//           <button className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:inline-flex">
//             View all
//           </button>
//         </div>

//         <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {categories.map((c) => (
//             <div
//               key={c.name}
//               className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/60"
//             >
//               <div className="flex items-center justify-between">
//                 <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-900 text-white shadow-sm">
//                   <span className="text-xl">{c.icon}</span>
//                 </div>
//                 <span className="text-xs text-slate-400 group-hover:text-slate-900">
//                   →
//                 </span>
//               </div>
//               <p className="mt-4 text-base font-extrabold">{c.name}</p>
//               <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* FEATURED STRIP */}
//       <section id="featured" className="mx-auto max-w-6xl px-4 pb-12">
//         <div className="rounded-3xl bg-slate-900 px-6 py-10 text-white shadow-xl shadow-slate-300/50 md:px-10">
//           <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
//             <div>
//               <h3 className="text-2xl font-extrabold">Today’s Specials</h3>
//               <p className="mt-2 max-w-2xl text-sm text-white/70">
//                 Limited-time combos and chef picks. Quick add to cart and
//                 checkout.
//               </p>
//             </div>
//             <div className="flex flex-wrap gap-3">
//               <button className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100">
//                 View specials
//               </button>
//               <button className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
//                 Order specials
//               </button>
//             </div>
//           </div>

//           <div className="mt-8 grid gap-4 md:grid-cols-3">
//             {[
//               {
//                 title: "Lunch Saver",
//                 desc: "Rice + curry + drink",
//                 meta: "From Rs. 1,990",
//               },
//               {
//                 title: "Kottu Deal",
//                 desc: "Kottu + sauce + drink",
//                 meta: "From Rs. 1,790",
//               },
//               {
//                 title: "Family Pack",
//                 desc: "4 meals + sides",
//                 meta: "From Rs. 6,990",
//               },
//             ].map((s) => (
//               <div
//                 key={s.title}
//                 className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10 hover:bg-white/15"
//               >
//                 <p className="text-sm font-extrabold">{s.title}</p>
//                 <p className="mt-1 text-sm text-white/70">{s.desc}</p>
//                 <p className="mt-4 text-sm font-extrabold text-emerald-300">
//                   {s.meta}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how" className="mx-auto max-w-6xl px-4 pb-12">
//         <h2 className="text-2xl font-extrabold">How it works</h2>
//         <p className="mt-1 text-sm text-slate-600">
//           Simple steps from craving to delivery.
//         </p>

//         <div className="mt-6 grid gap-4 md:grid-cols-3">
//           {steps.map((s, idx) => (
//             <div
//               key={s.title}
//               className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg hover:shadow-slate-200/60"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-sm font-extrabold text-white">
//                   {idx + 1}
//                 </div>
//                 <p className="text-base font-extrabold">{s.title}</p>
//               </div>
//               <p className="mt-3 text-sm text-slate-600">{s.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* REVIEWS */}
//       <section className="mx-auto max-w-6xl px-4 pb-12">
//         <h2 className="text-2xl font-extrabold">Customer reviews</h2>
//         <p className="mt-1 text-sm text-slate-600">
//           Real feedback from happy orders.
//         </p>

//         <div className="mt-6 grid gap-4 md:grid-cols-3">
//           {[
//             {
//               name: "Nimal",
//               text: "Fast delivery. Kottu was perfect and spicy!",
//             },
//             { name: "Shani", text: "Loved the clean UI and quick ordering." },
//             { name: "Ruwan", text: "Lamprais tasted like homemade. 10/10." },
//           ].map((r) => (
//             <div
//               key={r.name}
//               className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
//             >
//               <p className="text-sm text-slate-700">“{r.text}”</p>
//               <div className="mt-4 flex items-center justify-between">
//                 <p className="text-sm font-extrabold">{r.name}</p>
//                 <span className="text-xs text-slate-500">Verified</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer id="contact" className="border-t border-slate-200 bg-white">
//         <div className="mx-auto max-w-6xl px-4 py-10">
//           <div className="grid gap-8 md:grid-cols-4">
//             <div>
//               <div className="flex items-center gap-3">
//                 <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white">
//                   🍽️
//                 </div>
//                 <div>
//                   <p className="text-lg font-extrabold leading-none">
//                     Ralahami.lk
//                   </p>
//                   <p className="text-xs text-slate-500">Fresh • Fast • Local</p>
//                 </div>
//               </div>
//               <p className="mt-3 text-sm text-slate-600">
//                 Sri Lankan food made fresh — delivered with care.
//               </p>
//             </div>

//             <div className="text-sm">
//               <p className="font-extrabold">Quick Links</p>
//               <ul className="mt-3 space-y-2 text-slate-600">
//                 <li>
//                   <a className="hover:text-slate-900" href="#menu">
//                     Menu
//                   </a>
//                 </li>
//                 <li>
//                   <a className="hover:text-slate-900" href="#featured">
//                     Specials
//                   </a>
//                 </li>
//                 <li>
//                   <a className="hover:text-slate-900" href="#how">
//                     How it works
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             <div className="text-sm">
//               <p className="font-extrabold">Support</p>
//               <ul className="mt-3 space-y-2 text-slate-600">
//                 <li>
//                   <a className="hover:text-slate-900" href="#">
//                     Help Center
//                   </a>
//                 </li>
//                 <li>
//                   <a className="hover:text-slate-900" href="#">
//                     Delivery Areas
//                   </a>
//                 </li>
//                 <li>
//                   <a className="hover:text-slate-900" href="#">
//                     Terms & Privacy
//                   </a>
//                 </li>
//               </ul>
//             </div>

//             <div className="text-sm">
//               <p className="font-extrabold">Contact</p>
//               <div className="mt-3 space-y-2 text-slate-600">
//                 <p>📞 +94 xx xxx xxxx</p>
//                 <p>📍 Colombo, Sri Lanka</p>
//                 <p>✉️ support@ralahami.lk</p>
//               </div>
//               <button className="mt-4 w-full rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">
//                 WhatsApp Order
//               </button>
//             </div>
//           </div>

//           <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
//             <p>
//               © {new Date().getFullYear()} Ralahami.lk. All rights reserved.
//             </p>
//             <p>Built with MERN • Tailwind</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }
