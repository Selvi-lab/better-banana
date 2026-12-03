
"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agree) {
      setError("Please accept Terms and Conditions.");
      return;
    }

    setLoading(true);

    try {
      // Connect Flask API here.
      // Example:
      //
      // const response = await fetch(
      //   "http://localhost:5000/api/register",
      //   {
      //     method: "POST",
      //     headers: { "Content-Type": "application/json" },
      //     body: JSON.stringify({
      //       name,
      //       email,
      //       phone,
      //       password
      //     }),
      //   }
      // );
      //
      // const data = await response.json();
      //
      // if (!response.ok) {
      //   throw new Error(data.message || "Registration failed");
      // }

      setError("Connect your Flask API to enable registration.");

    } catch (err) {
      setError(err.message || "Unable to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5EBD7] px-4 py-8">

      {/* BACK TO HOME */}
      <div className="mx-auto mb-5 max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#183D2B] transition hover:text-[#C89B5B]"
        >
          ← Back to Home
        </Link>
      </div>

      {/* MAIN REGISTER CONTAINER */}
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">

        {/* ================================= */}
        {/* LEFT SIDE - REGISTER FORM */}
        {/* ================================= */}

        <div className="order-1 flex items-center justify-center bg-white px-6 py-10 md:px-10 md:py-12">

          <div className="w-full max-w-md">

            {/* FORM HEADING */}
            <div className="mb-7">

              <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#C89B5B]">
                Create Your Account
              </p>

              <h2 className="font-serif text-3xl font-bold text-[#183D2B] md:text-4xl">
                Join BANANA FIBRE
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Create your account and discover sustainable
                handmade banana fibre products.
              </p>

            </div>

            {/* REGISTER FORM */}
            <form onSubmit={handleRegister} className="space-y-4">

              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#183D2B]">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAF7] px-4 py-3.5 text-sm outline-none transition focus:border-[#183D2B] focus:ring-2 focus:ring-[#183D2B]/10"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#183D2B]">
                  Email ID
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAF7] px-4 py-3.5 text-sm outline-none transition focus:border-[#183D2B] focus:ring-2 focus:ring-[#183D2B]/10"
                />
              </div>

              {/* PHONE NUMBER */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#183D2B]">
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="Enter 10-digit mobile number"
                  autoComplete="tel"
                  inputMode="numeric"
                  required
                  maxLength={10}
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
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAF7] px-4 py-3.5 pr-16 text-sm outline-none transition focus:border-[#183D2B] focus:ring-2 focus:ring-[#183D2B]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#527A46] hover:text-[#183D2B]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

                <p className="mt-1 text-[10px] text-gray-400">
                  Minimum 8 characters.
                </p>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#183D2B]">
                  Confirm Password
                </label>

                <div className="relative">

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAF7] px-4 py-3.5 pr-16 text-sm outline-none transition focus:border-[#183D2B] focus:ring-2 focus:ring-[#183D2B]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#527A46] hover:text-[#183D2B]"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>

                </div>
              </div>

              {/* TERMS & CONDITIONS */}
              <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-gray-600">

                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#183D2B]"
                />

                <span>
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="font-semibold text-[#183D2B] hover:text-[#C89B5B]"
                  >
                    Terms & Conditions
                  </Link>
                  {" "}and{" "}
                  <Link
                    href="/privacy"
                    className="font-semibold text-[#183D2B] hover:text-[#C89B5B]"
                  >
                    Privacy Policy
                  </Link>.
                </span>

              </label>

              {/* ERROR MESSAGE */}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-100 bg-red-50 p-3 text-xs text-red-600"
                >
                  {error}
                </p>
              )}

              {/* SUCCESS MESSAGE */}
              {success && (
                <p
                  role="status"
                  className="rounded-lg bg-green-50 p-3 text-xs text-green-700"
                >
                  {success}
                </p>
              )}

              {/* CREATE ACCOUNT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#183D2B] py-3.5 text-sm font-bold tracking-widest text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#527A46] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
              </button>

            </form>

            {/* LOGIN LINK */}
            <div className="mt-6 text-center">

              <p className="text-sm text-gray-500">
                Already have an account?{" "}

                <Link
                  href="/login"
                  className="font-bold text-[#183D2B] transition hover:text-[#C89B5B]"
                >
                  Login
                </Link>
              </p>

            </div>

            {/* FOOTER */}
            <div className="mt-8 border-t border-gray-100 pt-5 text-center">

              <p className="text-[10px] tracking-widest text-gray-400">
                © 2026 BANANA FIBRE. ALL RIGHTS RESERVED.
              </p>

            </div>

          </div>

        </div>

        {/* ================================= */}
        {/* RIGHT SIDE - BACKGROUND IMAGE */}
        {/* ================================= */}

        <div
          className="order-2 relative flex min-h-[450px] flex-col justify-between overflow-hidden bg-cover bg-center p-8 text-white md:min-h-[750px] md:p-12"
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(12, 45, 29, 0.58),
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

            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >

              <div className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-lg">

                <img
                  src="/banners/logo.png"
                  alt="BANAFIBRE Logo"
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
            <div className="mt-24">

              <p className="mb-4 text-xs font-bold uppercase tracking-[.3em] text-[#E8B76B]">
                Join Our Community
              </p>

              <h2 className="font-serif text-4xl font-bold leading-tight md:text-5xl">
                Be Natural,
                <br />
                Be Sustainable.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-white/90">
                Become part of our eco-friendly community.
                Explore beautiful handmade banana fibre products
                and support our talented rural artisans.
              </p>

            </div>

          </div>

          {/* BOTTOM CONTENT */}
          <div className="relative z-10 mt-16">

            <div className="mb-4 h-px w-full bg-white/40" />

            <p className="text-xs tracking-widest text-white/90">
              HANDMADE WITH LOVE • INSPIRED BY NATURE
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}
