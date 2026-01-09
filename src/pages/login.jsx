import toast from "react-hot-toast";
import useAuthStore from "../store/authStore";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const isLoading = useAuthStore((state) => state.isLoading);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      const result = await login(email, password);
      if (result.success) {
        toast.success("Login successful!");
      } else {
        toast.error(result.message || "Login failed");
      }
    } catch (e) {
      toast.error("Something went wrong");
      console.log("Login error:", e);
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
              🍽️
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
              Welcome back
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Sign in to continue to{" "}
              <span className="font-semibold text-emerald-400">
                Ralahami.lk
              </span>
            </p>
          </div>

          {/* card */}
          <div className="rounded-3xl bg-white/5 p-6 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur">
            <div className="space-y-4">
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-10 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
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

                <div className="mt-2 flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs text-slate-300">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-white/20 bg-white/10 text-emerald-400 focus:ring-emerald-500/20"
                    />
                    Remember me
                  </label>

                  <button
                    type="button"
                    className="text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                    onClick={() => toast("Add forgot-password page later 🙂")}
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={protectClick(handleLogin)}
                className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/10 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <span className="transition group-hover:translate-x-0.5">
                      →
                    </span>
                  </>
                )}
              </button>

              {/* divider */}
              <div className="flex items-center gap-3 py-2">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-slate-400">or</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* social buttons (UI only) */}
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
                  onClick={() => toast("Connect Google login later")}
                >
                  Continue with Google
                </button>
                <button
                  type="button"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
                  onClick={() => toast("Connect Facebook login later")}
                >
                  Continue with Facebook
                </button>
              </div>

              {/* footer text */}
              <p className="pt-2 text-center text-xs text-slate-400">
                Don’t have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  Create one
                </Link>
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} Ralahami.lk • Secure login
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Prevent double clicks / spam clicks.
 * Keeps your UI safe and avoids multiple requests.
 */
function protectClick(fn) {
  let locked = false;
  return async (...args) => {
    if (locked) return;
    locked = true;
    try {
      await fn(...args);
    } finally {
      setTimeout(() => (locked = false), 350);
    }
  };
}
