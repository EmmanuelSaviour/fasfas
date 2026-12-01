
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logos/fasfas-logo.png";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      await login(email.trim().toLowerCase(), password);

      const destination =
        location.state?.from === "/community/forest"
          ? "/community/forest"
          : "/dashboard";

      navigate(destination, { replace: true });
    } catch (loginError) {
      console.error("Login error:", loginError);
      setError(
        loginError.message ||
          "Unable to log in. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 px-6 py-12 transition-colors duration-300 dark:from-[#071B14] dark:via-[#0B2118] dark:to-[#10271E]">
      <div className="mx-auto flex min-h-[80vh] max-w-md items-center justify-center">
        <div className="w-full">
          {/* Brand */}
          <div className="mb-8 text-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center"
            >
              <img
                src={logo}
                alt="FasFas Logo"
                className="h-20 w-auto object-contain"
              />
            </Link>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-[#F1F5F9]">
              Welcome back
            </h1>

            <p className="mt-2 text-gray-600 dark:text-[#A7B8AE]">
              Keep moving. Keep growing.
            </p>
          </div>

          {/* Login Card */}
          <div className="w-full rounded-3xl border border-gray-100 bg-white p-8 shadow-xl transition-colors duration-300 dark:border-[#254536] dark:bg-[#10271E] dark:shadow-[0_18px_50px_rgba(0,0,0,0.35)] md:p-10">
            <form className="space-y-5" onSubmit={handleLogin}>
              {error && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                  {error}
                </div>
              )}

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-700 dark:text-[#D1DDD5]"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  disabled={loading}
                  autoComplete="email"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-gray-50 dark:border-[#315442] dark:bg-[#0B2118] dark:text-[#F1F5F9] dark:placeholder:text-[#82988A] dark:focus:border-[#2DBA4E] dark:focus:ring-[#2DBA4E]/15 dark:disabled:bg-[#071B14]"
                />
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-gray-700 dark:text-[#D1DDD5]"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-emerald-600 transition hover:text-emerald-700 dark:text-[#4ADE80] dark:hover:text-[#86EFAC]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  disabled={loading}
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-gray-50 dark:border-[#315442] dark:bg-[#0B2118] dark:text-[#F1F5F9] dark:placeholder:text-[#82988A] dark:focus:border-[#2DBA4E] dark:focus:ring-[#2DBA4E]/15 dark:disabled:bg-[#071B14]"
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-emerald-600 px-6 py-3.5 font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-emerald-700 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#168044] dark:hover:bg-[#1B9650]"
              >
                {loading
                  ? "🌿 Checking your account..."
                  : "🌿 Continue Growing"}
              </button>
            </form>

            {/* Register */}
            <div className="mt-8 border-t border-gray-100 pt-6 text-center dark:border-[#254536]">
              <p className="text-sm text-gray-600 dark:text-[#A7B8AE]">
                Don't have a FasFas account?
              </p>

              <Link
                to="/register"
                className="mt-2 inline-block font-semibold text-emerald-600 transition hover:text-emerald-700 dark:text-[#4ADE80] dark:hover:text-[#86EFAC]"
              >
                Plant your tree →
              </Link>
            </div>
          </div>

          {/* Back Home */}
          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-sm font-medium text-gray-500 transition hover:text-emerald-600 dark:text-[#A7B8AE] dark:hover:text-[#4ADE80]"
            >
              ← Back to FasFas
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
