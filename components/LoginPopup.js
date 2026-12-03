"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./Auth";

const SEEN_KEY = "banana_login_popup_seen";

export default function LoginPopup({ delayMs = 4000 }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ready || user) return;
    if (sessionStorage.getItem(SEEN_KEY)) return; // oru session ku oru dhadava mattum

    const t = setTimeout(() => setOpen(true), delayMs);
    return () => clearTimeout(t);
  }, [ready, user, delayMs]);

  const close = () => {
    sessionStorage.setItem(SEEN_KEY, "1");
    setOpen(false);
  };

  if (!open || user) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Login"
      onClick={close}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(10, 43, 12, 0.55)",
        display: "grid",
        placeItems: "center",
        zIndex: 1000,
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fffdf5",
          color: "#173d2b",
          borderRadius: 16,
          padding: "28px 24px",
          width: "100%",
          maxWidth: 380,
          textAlign: "center",
          boxShadow: "0 20px 50px rgba(0,0,0,.25)",
          position: "relative",
        }}
      >
        <button
          onClick={close}
          aria-label="Close"
          style={{
            position: "absolute",
            top: 10,
            right: 14,
            border: 0,
            background: "transparent",
            fontSize: 22,
            cursor: "pointer",
            color: "#173d2b",
          }}
        >
          ×
        </button>

        <div style={{ fontSize: 42 }}>🍌</div>
        <h2 style={{ margin: "8px 0 6px", fontSize: 20 }}>Welcome to Banana!</h2>
        <p style={{ margin: 0, fontSize: 14, color: "#51594a", lineHeight: 1.5 }}>
          "Log in to access your cart, orders, and offers. No login is required to browse products."
        </p>

        <div style={{ display: "grid", gap: 10, marginTop: 20 }}>
          <button
            onClick={() => {
              close();
              router.push("/login");
            }}
            style={{
              border: 0,
              borderRadius: 10,
              padding: "12px 16px",
              background: "#16491d",
              color: "#fff",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Login / Sign up
          </button>
          <button
            onClick={close}
            style={{
              border: "1px solid #d9d7c8",
              borderRadius: 10,
              padding: "11px 16px",
              background: "#fff",
              color: "#354331",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Continue browsing
          </button>
        </div>
      </div>
    </div>
  );
}
