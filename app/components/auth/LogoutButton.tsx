"use client";

import { useState } from "react";

export default function LogoutButton() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    setIsLoggingOut(true);
    setError("");

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("ログアウトに失敗しました。");
      window.location.assign("/");
    } catch {
      setError("ログアウトに失敗しました。もう一度お試しください。");
      setIsLoggingOut(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={logout}
        disabled={isLoggingOut}
        className="bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white px-4 py-2 rounded-md font-medium transition-colors"
      >
        {isLoggingOut ? "ログアウト中…" : "ログアウト"}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-red-300">{error}</p>}
    </div>
  );
}