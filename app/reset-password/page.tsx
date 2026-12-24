"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleReset(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (password.length < 8) {
      setErrorMessage("Password minimal 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Konfirmasi password tidak cocok.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabaseBrowser.auth.updateUser({
        password,
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      setSuccessMessage("Password berhasil diperbarui!");

      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch {
      setErrorMessage("Terjadi kesalahan. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={mainStyle}>
      <div style={cardStyle}>
        <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>
          Buat Password Baru
        </h1>

        <p style={{ color: "#b8accf", marginBottom: "25px" }}>
          Masukkan password baru untuk akun WESCOOT STORE kamu.
        </p>

        <form onSubmit={handleReset}>
          <label>Password Baru</label>
          <input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 8 karakter"
            style={inputStyle}
          />

          <label style={{ display: "block", marginTop: "18px" }}>
            Konfirmasi Password
          </label>
          <input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ulangi password baru"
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
            style={buttonStyle}
          >
            {loading ? "Menyimpan..." : "Simpan Password Baru"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "22px" }}>
          <Link href="/login" style={{ color: "#c4b5fd" }}>
            Kembali ke Login
          </Link>
        </p>
      </div>
    </main>
  );
}

const mainStyle: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "30px 16px",
  background: "radial-gradient(circle at top, #30205a, #100d1c 65%)",
  color: "#ffffff",
};

const cardStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "440px",
  padding: "36px",
  borderRadius: "20px",
  background: "rgba(28, 23, 45, 0.95)",
  border: "1px solid rgba(167, 139, 250, 0.2)",
  boxShadow: "0 20px 70px rgba(0,0,0,0.4)",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px",
  marginTop: "8px",
  borderRadius: "10px",
  border: "1px solid rgba(167, 139, 250, 0.3)",
  background: "#171225",
  color: "#ffffff",
  outline: "none",
  boxSizing: "border-box",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px",
  marginTop: "22px",
  border: "none",
  borderRadius: "10px",
  background: "#8b5cf6",
  color: "#ffffff",
  fontWeight: "bold",
  cursor: "pointer",
};
