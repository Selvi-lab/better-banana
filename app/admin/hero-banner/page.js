
"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Save,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  LayoutDashboard,
  Home,
  Loader2,
} from "lucide-react";
import Link from "next/link";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000";

export default function HeroBannerManagement() {
  const [enabled, setEnabled] = useState(true);
  const [savedEnabled, setSavedEnabled] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Get existing admin token
  const getAdminToken = () => {
    if (typeof window === "undefined") return null;

    return (
      localStorage.getItem("adminToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("access_token")
    );
  };

  // Fetch current banner setting
  const fetchSettings = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/hero-banner/status`,
        { cache: "no-store" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load settings");
      }

      setEnabled(data.enabled);
      setSavedEnabled(data.enabled);
    } catch (err) {
      setError(err.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Save setting to Flask API
  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const token = getAdminToken();

      if (!token) {
        throw new Error(
          "Admin login token not found. Please login again."
        );
      }

      const response = await fetch(
        `${API_URL}/api/admin/hero-banner`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            enabled: enabled,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save changes");
      }

      setSavedEnabled(data.enabled);
      setEnabled(data.enabled);

      setMessage(
        data.enabled
          ? "Hero Banner enabled successfully!"
          : "Hero Banner hidden successfully!"
      );
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const hasChanges = enabled !== savedEnabled;

  return (
    <div className="min-h-screen bg-[#F5F6F0] text-[#173D2B]">

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E9DF] bg-white/95 backdrop-blur">
        <div className="flex min-h-[72px] items-center justify-between px-4 py-3 sm:px-8">

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="grid h-10 w-10 place-items-center rounded-xl bg-[#F2F5ED] transition hover:bg-[#E5EBDD]"
            >
              <ArrowLeft size={19} />
            </Link>

            <div>
              <h1 className="text-lg font-bold sm:text-xl">
                Hero Banner Management
              </h1>
              <p className="text-xs text-gray-500">
                Manage your homepage banner visibility
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-[#EAF4E8] px-4 py-2 text-xs font-semibold text-[#34713C] sm:flex">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Admin Control
          </div>

        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-8 sm:py-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <LayoutDashboard size={16} />
          <Link href="/admin" className="hover:text-[#173D2B]">
            Dashboard
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#173D2B]">
            Hero Banner
          </span>
        </div>

        {/* Page Title */}
        <div>
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">
            Homepage Hero Banner
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Control whether the promotional banner appears on your
            BANAFIBRE customer homepage.
          </p>
        </div>

        {/* Notifications */}
        {message && (
          <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            <CheckCircle size={20} />
            {message}
          </div>
        )}

        {error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Banner Preview Card */}
        <section className="overflow-hidden rounded-2xl border border-[#E7E9DF] bg-white shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">

            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#EDF3E8] text-[#527A46]">
                <ImageIcon size={22} />
              </div>

              <div>
                <h3 className="font-bold">
                  Banner Preview
                </h3>
                <p className="text-xs text-gray-500">
                  Existing homepage hero design
                </p>
              </div>
            </div>

            <span className={`rounded-full px-4 py-2 text-xs font-bold ${
              loading
                ? "bg-gray-100 text-gray-500"
                : enabled
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
            }`}>
              {loading
                ? "Loading..."
                : enabled
                  ? "VISIBLE"
                  : "HIDDEN"}
            </span>

          </div>

          {/* Existing Banner Image */}
          <div className="bg-[#F4F0E5] p-3 sm:p-6">
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-xl border border-[#E6E0D1] bg-[#E8EBD8]">

              <img
                src="/banners/hero.jpg"
                alt="BANAFIBRE Hero Banner Preview"
                className={`aspect-[16/7] w-full object-cover transition duration-500 ${
                  enabled ? "" : "grayscale opacity-40"
                }`}
              />

              {!enabled && (
                <div className="absolute inset-0 grid place-items-center bg-black/30">
                  <div className="rounded-xl bg-white px-5 py-3 text-center shadow-lg">
                    <EyeOff
                      className="mx-auto mb-2 text-red-600"
                      size={25}
                    />
                    <p className="font-bold text-gray-800">
                      Banner Hidden
                    </p>
                    <p className="text-xs text-gray-500">
                      Customers cannot see this banner.
                    </p>
                  </div>
                </div>
              )}

            </div>

            <p className="mt-3 text-center text-xs text-gray-500">
              Preview of /public/banners/hero.jpg
            </p>
          </div>

          {/* Visibility Controls */}
          <div className="space-y-5 p-5 sm:p-7">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>
                <h3 className="text-base font-bold">
                  Banner Visibility
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Decide whether customers can see this banner.
                </p>
              </div>

              {/* Toggle */}
              <button
                type="button"
                disabled={loading || saving}
                onClick={() => {
                  setEnabled((value) => !value);
                  setMessage("");
                  setError("");
                }}
                aria-label="Toggle Hero Banner visibility"
                aria-pressed={enabled}
                className={`relative h-9 w-[72px] shrink-0 rounded-full transition duration-300 ${
                  enabled ? "bg-[#527A46]" : "bg-gray-300"
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                <span
                  className={`absolute top-1 grid h-7 w-7 place-items-center rounded-full bg-white shadow transition-all duration-300 ${
                    enabled ? "left-[40px]" : "left-1"
                  }`}
                >
                  {enabled ? (
                    <Eye size={15} className="text-[#527A46]" />
                  ) : (
                    <EyeOff size={15} className="text-gray-500" />
                  )}
                </span>
              </button>

            </div>

            {/* Status */}
            <div className={`rounded-xl p-4 ${
              enabled
                ? "bg-[#EFF6EA]"
                : "bg-[#FFF1EE]"
            }`}>
              <div className="flex items-center gap-3">

                {enabled ? (
                  <Eye className="text-[#527A46]" size={22} />
                ) : (
                  <EyeOff className="text-red-500" size={22} />
                )}

                <div>
                  <p className={`text-sm font-bold ${
                    enabled ? "text-[#34713C]" : "text-red-700"
                  }`}>
                    {enabled
                      ? "Hero Banner is Enabled"
                      : "Hero Banner is Disabled"}
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    {enabled
                      ? "The banner will appear on the customer homepage after saving."
                      : "The banner will be hidden from the customer homepage after saving."}
                  </p>
                </div>

              </div>
            </div>

            {/* Save Button */}
            <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">

              <button
                type="button"
                onClick={fetchSettings}
                disabled={loading || saving}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
              >
                <RefreshCw size={16} />
                Reset
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={loading || saving || !hasChanges}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#173D2B] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#28563B] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Save Changes
                  </>
                )}
              </button>

            </div>

          </div>
        </section>

        {/* Information Card */}
        <div className="flex items-start gap-3 rounded-xl border border-[#E6DFC9] bg-[#FBF8EF] p-5">
          <Home size={21} className="mt-0.5 shrink-0 text-[#A47B35]" />

          <div>
            <h3 className="text-sm font-bold text-[#664E26]">
              Homepage Display Information
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#806B46]">
              Your changes are saved in the BANAFIBRE database.
              Only authorized administrators can change the
              Hero Banner visibility. Customers cannot modify
              this setting.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}
