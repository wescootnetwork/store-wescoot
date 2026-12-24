"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleLogin(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const { data, error } =
        await supabaseBrowser.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (error) {
        setErrorMessage(
          error.message === "Invalid login credentials"
            ? "Email atau password salah."
            : error.message
        );
        return;
      }

      if (!data.user) {
        setErrorMessage("Login gagal. Silakan coba kembali.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setErrorMessage(
        "Terjadi kesalahan. Silakan coba kembali."
      );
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
        background:
          "radial-gradient(circle at top, #30205a, #100d1c 65%)",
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
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1
            style={{
              fontSize: "27px",
              fontWeight: 900,
              letterSpacing: "2px",
              marginBottom: "8px",
            }}
          >
            WESCOOT STORE
          </h1>

          <p style={{ color: "#b8a9d6", fontSize: "13px" }}>
            MEMBER ACCOUNT
          </p>

          <h2 style={{ fontSize: "23px", marginTop: "25px" }}>
            Selamat Datang Kembali!
          </h2>

          <p style={{ color: "#aaa2bd", fontSize: "13px", marginTop: "8px" }}>
            Login untuk melanjutkan ke WESCOOT Store.
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <label
            htmlFor="login-email"
            style={{ display: "block", marginBottom: "8px", fontSize: "13px" }}
          >
            Alamat Email
          </label>

          <input
            id="login-email"
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            style={inputStyle}
          />

          <label
            htmlFor="login-password"
            style={{ display: "block", margin: "18px 0 8px", fontSize: "13px" }}
          >
            Password
          </label>

          <input
            id="login-password"
            type="password"
            placeholder="Masukkan password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
            style={inputStyle}
          />

          <div style={{ textAlign: "right", marginTop: "12px" }}>
            <Link
              href="/forgot-password"
              style={{
                color: "#c4a5ff",
                fontSize: "12px",
                fontWeight: 600,
              }}
            >
              Lupa Password?
            </Link>
          </div>

          {errorMessage && (
            <p
              role="alert"
              style={{
                color: "#ff8c9b",
                background: "rgba(220, 38, 60, 0.12)",
                padding: "12px",
                borderRadius: "8px",
                fontSize: "13px",
                marginTop: "18px",
              }}
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "24px",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              background: loading
                ? "#66518e"
                : "linear-gradient(135deg, #8b5cf6, #6d28d9)",
              color: "#ffffff",
              fontWeight: 800,
              fontSize: "14px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "MEMPROSES..." : "LOGIN SEKARANG"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            color: "#aaa2bd",
            fontSize: "13px",
            marginTop: "25px",
          }}
        >
          Belum punya akun?{" "}
          <Link
            href="/register"
            style={{ color: "#c4a5ff", fontWeight: 700 }}
          >
            Daftar sekarang
          </Link>
        </p>

        <div
          style={{
            textAlign: "center",
            marginTop: "25px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "18px",
          }}
        >
          <Link
            href="/"
            style={{ color: "#aaa2bd", fontSize: "12px" }}
          >
            ← Kembali ke Store
          </Link>
        </div>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 14px",
  borderRadius: "9px",
  border: "1px solid rgba(167, 139, 250, 0.25)",
  background: "#171326",
  color: "#ffffff",
  outline: "none",
  fontSize: "14px",
  boxSizing: "border-box",
};
