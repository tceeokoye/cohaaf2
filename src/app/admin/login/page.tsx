"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HiEye, HiEyeOff } from "react-icons/hi"; // Fixed import

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (email === "admin@cohaaf.org" && password === "password") {
      router.push("/admin");
    } else {
      setError("Invalid credentials. Use admin@cohaaf.org / password for demo.");
    }
  };

  const inputBaseClasses =
    "w-full px-4 py-3 rounded-xl border transition-all duration-200 text-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-500";

  return (
    <section className="h-dvh flex justify-center items-center bg-gradient-to-br from-indigo-50 to-indigo-100">
      <div className="max-w-md w-full mx-auto bg-white p-10 rounded-2xl shadow-xl border border-gray-200">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Admin Login
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <label className="block text-gray-600 mb-2 font-medium">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="admin@example.com"
              className={`${inputBaseClasses} ${
                error && !email ? "border-red-500" : "border-gray-300"
              } focus:border-indigo-500`}
              required
            />
          </div>

          <div className="relative">
            <label className="block text-gray-600 mb-2 font-medium">Password</label>
            <div className="relative">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                placeholder="********"
                className={`${inputBaseClasses} ${
                  error && !password ? "border-red-500" : "border-gray-300"
                } focus:border-indigo-500 pr-12`}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-500 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <HiEyeOff size={22} /> : <HiEye size={22} />}
              </button>
            </div>
          </div>

          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

          <div className="flex justify-end">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1"
            >
              Sign In
            </button>
          </div>
        </form>
        <p className="text-gray-500 text-center text-sm mt-6">
          Use <span className="font-medium">admin@cohaaf.org</span> / <span className="font-medium">password</span> for demo
        </p>
      </div>
    </section>
  );
}
