import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const result = login(email, password);

    if (result.success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <main className="min-h-screen bg-light flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl min-h-[600px] lg:min-h-[650px] bg-white rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-2">
        <section className="relative bg-dark text-light p-6 sm:p-8 lg:p-12 flex flex-col justify-between overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="bg-primary p-2.5 rounded-xl">
              <LayoutDashboard size={24} className="text-dark" />
            </div>

            <div>
              <h1 className="text-lg sm:text-xl font-bold">Admin Panel</h1>

              <p className="text-[10px] sm:text-xs text-light/50 tracking-wider uppercase">
                Management System
              </p>
            </div>
          </div>

          <div className="relative z-10 py-8 lg:py-0">
            <span className="inline-flex items-center gap-2 text-primary text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
              <span className="w-6 h-[2px] bg-primary" />
              Welcome Back
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight max-w-lg">
              Manage Your Business
              <span className="text-primary"> Smarter.</span>
            </h2>

            <p className="text-light/60 text-sm sm:text-base leading-relaxed max-w-md mt-5">
              Manage your articles, clients, services, products, and
              testimonials through one centralized platform.
            </p>

            <div className="hidden sm:flex items-center gap-3 mt-8">
              <div className="flex -space-x-2">
                <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center border-2 border-dark">
                  <LayoutDashboard size={15} className="text-dark" />
                </span>

                <span className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center border-2 border-dark">
                  <ShieldCheck size={15} className="text-dark" />
                </span>
              </div>

              <p className="text-xs text-light/50">
                Everything you need,
                <br />
                in one workspace.
              </p>
            </div>
          </div>

          <div className="relative z-10 hidden sm:flex items-center justify-between border-t border-light/10 pt-5">
            <p className="text-xs text-light/40">© 2026 Admin Panel</p>

            <p className="text-xs text-light/40">Secure Management</p>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10 lg:p-12 xl:p-16">
          <div className="w-full max-w-md">
            <div className="mb-8 sm:mb-10">
              <div className="w-12 h-12 rounded-xl bg-near flex items-center justify-center mb-5">
                <LockKeyhole size={23} className="text-secnear" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-dark">
                Sign In
              </h2>

              <p className="text-neutral text-sm mt-2 leading-relaxed">
                Welcome back! Please enter your credentials to access your
                dashboard.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-dark mb-2"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral"
                  />

                  <input
                    id="email"
                    type="email"
                    placeholder="admin@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    required
                    className="w-full pl-11 pr-4 py-3.5 text-sm rounded-xl border border-near bg-light/50 text-dark placeholder:text-neutral/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-dark mb-2"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    className="w-full pl-11 pr-12 py-3.5 text-sm rounded-xl border border-near bg-light/50 text-dark placeholder:text-neutral/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral hover:text-dark transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-xl"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-primary text-dark font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-secondary active:scale-[0.99] transition duration-300"
              >
                Sign In
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-near">
              <div className="flex items-center justify-center gap-2 text-neutral">
                <ShieldCheck size={15} />

                <p className="text-xs text-center">Authorized personnel only</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default LoginPage;
