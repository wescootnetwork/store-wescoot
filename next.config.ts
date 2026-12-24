import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,

  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_KEY: process.env.NEXT_SUPABASE_KEY,
  },
};

export default nextConfig;
