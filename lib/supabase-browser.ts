import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublicKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;

if (!supabaseUrl || !supabasePublicKey) {
  throw new Error("Konfigurasi Supabase browser belum lengkap.");
}

export const supabaseBrowser = createClient(
  supabaseUrl,
  supabasePublicKey
);
