
"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);

    try {
      // Connect your Flask login API here.

      setError("Connect your backend API to enable login.");
    } catch (err) {
      setError("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5EBD7] px-4 py-10">

      {/* BACK TO HOME */}
      <div className="mx-auto mb-6 max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#183D2B] hover:text-[#C89B5B] glow text"
        >
          ← Back to Home
        </Link>
      </div>

      {/* LOGIN CONTAINER */}
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">

        {/* LEFT SIDE - BANANA GARDEN BACKGROUND */}
        <div
          className="relative flex min-h-[550px] flex-col justify-between overflow-hidden bg-cover bg-center p-8 text-white md:p-12"
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(12, 45, 29, 0.62),
                rgba(12, 45, 29, 0.78)
              ),
              url('/banners/login-banana-grove.png')
            `,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          {/* BRAND LOGO */}
          <div className="relative z-10">

            <Link href="/" className="inline-flex items-center gap-3">

              <div className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-lg">
                <img
                  src="/banners/logo.png"
                  alt="BANANA FIBRE Logo"
                  className="h-9 w-9 object-contain"
                />
              </div>

              <div>
                <h1 className="font-serif text-2xl font-bold tracking-wide">
                  BANANA FIBRE
                </h1>

                <p className="text-[9px] tracking-[.25em] text-[#E8B76B]">
                  NATURE IN EVERY THREAD
                </p>
              </div>

            </Link>

            {/* BRAND CONTENT */}
            <div className="mt-20">

              <p className="mb-4 text-xs font-semibold uppercase tracking-[.3em] text-[#E8B76B]">
                Welcome to Nature
              </p>

              <h2 className="font-serif text-4xl font-bold leading-tight md:text-5xl">
                Nature's Beauty,
                <br />
                In Every Thread.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-white/90">
                Discover beautiful handmade banana fibre products.
                Shop sustainably and support our talented rural artisans.
              </p>

            </div>

          </div>

          {/* BOTTOM TEXT */}
          <div className="relative z-10 mt-16">

            <div className="mb-4 h-px w-full bg-white/40" />

            <p className="text-xs tracking-widest text-white/90">
              HANDMADE WITH LOVE • INSPIRED BY NATURE
            </p>

          </div>

        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="flex items-center justify-center bg-white p-7 md:p-12">

          <div className="w-full max-w-md">

            {/* HEADING */}
            <div className="mb-8">

              <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#C89B5B]">
                Welcome Back
              </p>

              <h2 className="font-serif text-3xl font-bold text-[#183D2B]">
                Login to Your Account
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Enter your details to continue shopping.
              </p>

            </div>

            <form onSubmit={handleLogin} className="space-y-5">

              {/* EMAIL */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-[#183D2B]">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAF7] px-4 py-3.5 text-sm outline-none transition focus:border-[#183D2B] focus:ring-2 focus:ring-[#183D2B]/10"
                />

              </div>

              {/* PASSWORD */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-[#183D2B]">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAF7] px-4 py-3.5 pr-20 text-sm outline-none transition focus:border-[#183D2B] focus:ring-2 focus:ring-[#183D2B]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#527A46] hover:text-[#183D2B]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              {/* REMEMBER + FORGOT PASSWORD */}
              <div className="flex items-center justify-between gap-2">

                <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-600">

                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 accent-[#183D2B]"
                  />

                  Remember me

                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#527A46] hover:text-[#C89B5B]"
                >
                  Forgot Password?
                </Link>

              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-xs text-red-600"
                >
                  {error}
                </p>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#183D2B] py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#527A46] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Please wait..." : "LOGIN"}
              </button>

            </form>

            {/* REGISTER */}
            <div className="mt-8 text-center">

              <p className="text-sm text-gray-500">
                Don't have an account?{" "}

                <Link
                  href="/register"
                  className="font-bold text-[#183D2B] hover:text-[#C89B5B]"
                >
                  Create Account
                </Link>
              </p>

            </div>

            {/* FOOTER */}
            <div className="mt-10 border-t border-gray-100 pt-6 text-center">

              <p className="text-[10px] tracking-widest text-gray-400">
                © 2026 BANANA FIBRE. ALL RIGHTS RESERVED.
              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}
