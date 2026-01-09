import toast from "react-hot-toast";
import useAuthStore from "../store/authStore";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const handleRegister = async () => {
    try {
      if (!name || !email || !phone || !password) {
        toast.error("Please fill in all fields");
        return;
      }
      if (password.length < 6) {
        toast.error("Password must be at least 6 characters");
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        toast.error("Please enter a valid email address");
        return;
      }
      if (!/^\d{10}$/.test(phone)) {
        toast.error("Please enter a valid 10-digit phone number");
        return;
      }

      const result = await register(name, email, phone, password);
      if (result.success) {
        toast.success("Registration successful!");
      } else {
        toast.error(result.message || "Registration failed");
      }
    } catch (e) {
      toast.error("Something went wrong");
      console.log("Registration error:", e);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      {/* glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute top-16 left-[10%] h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-[8%] h-[420px] w-[420px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          {/* header */}
          <div className="mb-7 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/10 backdrop-blur">
              ✨
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
              Create an account
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Join{" "}
              <span className="font-semibold text-emerald-400">
                Ralahami.lk
              </span>{" "}
              and start ordering faster
            </p>
          </div>

          {/* card */}
          <div className="rounded-3xl bg-white/5 p-6 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur">
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-200">
                  Name
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    👤
                  </span>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-10 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-200">
                  Email
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    ✉️
                  </span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-10 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-200">
                  Phone
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    📞
                  </span>
                  <input
                    type="text"
                    placeholder="07XXXXXXXX"
                    value={phone}
                    onChange={(e) =>
                      setPhone(
                        e.target.value.replace(/[^\d]/g, "").slice(0, 10)
                      )
                    }
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-10 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Enter 10 digits (e.g., 0771234567)
                </p>
              </div>

              {/* Password */}
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-200">
                  Password
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    🔒
                  </span>
                  <input
                    type={showPw ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-10 py-3 pr-12 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl px-2 py-1 text-xs font-semibold text-slate-300 hover:bg-white/10"
                    aria-label={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw ? "Hide" : "Show"}
                  </button>
                </div>

                {/* strength hint */}
                <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                  <span>Use 6+ characters</span>
                  <span
                    className={password.length >= 6 ? "text-emerald-300" : ""}
                  >
                    {password.length}/6
                  </span>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={handleRegister}
                disabled={isLoading}
                className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/10 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />
                    Registering...
                  </>
                ) : (
                  <>
                    Create account
                    <span className="transition group-hover:translate-x-0.5">
                      →
                    </span>
                  </>
                )}
              </button>

              {/* footer */}
              <p className="pt-2 text-center text-xs text-slate-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Ralahami.lk • Secure signup
          </p>
        </div>
      </div>
    </div>
  );
}
