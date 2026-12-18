import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WESCOOT STORE — Premium Minecraft Store",
  description: "Upgrade pengalaman bermainmu di server WESCOOT dengan rank permanen dan bonus eksklusif."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
