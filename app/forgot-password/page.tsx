"use client";

import { useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase-browser";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleReset(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const { error } =
        await supabaseBrowser.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${window.location.origin}/reset-password`,
          }
        );

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      setSuccessMessage(
        "Jika email terdaftar, tautan reset password akan dikirim. Silakan periksa kotak masuk atau folder spam."
      );
    } catch {
      setErrorMessage("Terjadi kesalahan. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 16px",
        background: "radial-gradient(circle at top, #30205a, #100d1c 65%)",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          padding: "36px",
          borderRadius: "20px",
          background: "rgba(28, 23, 45, 0.95)",
          border: "1px solid rgba(167, 139, 250, 0.2)",
          boxShadow: "0 20px 70px rgba(0,0,0,0.4)",
        }}
      >
        <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>
          Lupa Password?
        </h1>

        <p style={{ color: "#b8accf", marginBottom: "25px" }}>
          Masukkan email akun kamu. Kami akan mengirimkan tautan
          untuk mengatur ulang password.
        </p>

        <form onSubmit={handleReset}>
          <label
            htmlFor="email"
            style={{ display: "block", marginBottom: "8px" }}
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nama@email.com"
            style={inputStyle}
          />

          {errorMessage && (
            <p style={{ color: "#ff7777", marginTop: "15px" }}>
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p style={{ color: "#86efac", marginTop: "15px" }}>
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "13px",
              marginTop: "22px",
              border: "none",
              borderRadius: "10px",
              background: "#8b5cf6",
              color: "#ffffff",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Mengirim..." : "Kirim Link Reset Password"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "22px" }}>
          Ingat password?{" "}
          <Link href="/login" style={{ color: "#c4b5fd" }}>
            Kembali ke Login
          </Link>
        </p>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px",
  borderRadius: "10px",
  border: "1px solid rgba(167, 139, 250, 0.3)",
  background: "#171225",
  color: "#ffffff",
  outline: "none",
  boxSizing: "border-box",
};
