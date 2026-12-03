"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/Auth";

const REASONS = {
  cart: "Cart ku add panna login pannunga.",
  buy: "Buy panna login pannunga.",
  wishlist: "Wishlist ku add panna login pannunga.",
};

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { login } = useAuth();

  const next = params.get("next") || "/";
  const reason = params.get("reason");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Open-redirect safety: own site path mattum allow
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.includes("@") || password.length < 6) {
      setError("Valid email um, minimum 6 character password um kudunga.");
      return;
    }

    setLoading(true);
    try {
      // TODO: inga unga real login API call podunga
      // const res = await fetch("/api/login", { method: "POST", body: JSON.stringify({ email, password }) });
      // if (!res.ok) throw new Error("Invalid credentials");
      // const user = await res.json();

      const user = { name: email.split("@")[0], email }; // demo user
      login(user);
      router.replace(safeNext); // previous page ku thirumbi poiduvom
    } catch {
      setError("Login fail aayiduchu. Marupadiyum try pannunga.");
    } finally {
      setLoading(false);
    }
  }

  const input = {
    width: "100%",
    border: "1px solid #dedbc9",
    borderRadius: 10,
    padding: "12px 14px",
    fontSize: 14,
    background: "#fffefa",
    color: "#173d2b",
    outline: "none",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f8f7e9",
        padding: 16,
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: 400,
          background: "#fffdf5",
          border: "1px solid #e5e0ca",
          borderRadius: 16,
          padding: "30px 26px",
          display: "grid",
          gap: 14,
          color: "#173d2b",
          boxShadow: "0 10px 30px rgba(23,61,43,.08)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 40 }}>🍌</div>
          <h1 style={{ margin: "6px 0 4px", fontSize: 24 }}>Login</h1>
          <p style={{ margin: 0, fontSize: 13, color: "#51594a" }}>
            {reason && REASONS[reason] ? REASONS[reason] : "Welcome back! Login pannunga."}
          </p>
        </div>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
          autoComplete="email"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
          autoComplete="current-password"
          required
        />

        {error && (
          <div style={{ background: "#fae0dc", color: "#a43a2c", padding: "9px 12px", borderRadius: 8, fontSize: 12 }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            border: 0,
            borderRadius: 10,
            padding: "13px 16px",
            background: "#16491d",
            color: "#fff",
            fontWeight: 700,
            fontSize: 14,
            cursor: loading ? "wait" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <Link href="/" style={{ textAlign: "center", fontSize: 13, color: "#28642c", textDecoration: "none" }}>
          ← Continue browsing without login
        </Link>
      </form>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
