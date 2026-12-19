import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

const RANK_PRICES: Record<string, number> = {
  vip: 30000,
  divine: 55000,
  ultimate: 72000,
  heroic: 150000,
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const username = body.minecraft_username;
    const edition = body.minecraft_edition;
    const rank = body.rank_slug;

    if (
      typeof username !== "string" ||
      typeof edition !== "string" ||
      typeof rank !== "string"
    ) {
      return NextResponse.json(
        { error: "Data pesanan tidak lengkap." },
        { status: 400 }
      );
    }

    if (!["Java", "Bedrock"].includes(edition)) {
      return NextResponse.json(
        { error: "Edisi Minecraft tidak valid." },
        { status: 400 }
      );
    }

    const validUsername =
      edition === "Java"
        ? /^[a-zA-Z0-9_]{3,16}$/.test(username)
        : /^\.[a-zA-Z0-9_]{3,16}$/.test(username);

    if (!validUsername) {
      return NextResponse.json(
        { error: "Username Minecraft tidak valid." },
        { status: 400 }
      );
    }

    const rankPrice = RANK_PRICES[rank];

    if (!rankPrice) {
      return NextResponse.json(
        { error: "Rank tidak tersedia." },
        { status: 400 }
      );
    }

    const orderNumber =
      `WSC-${Date.now()}-${randomUUID().slice(0, 8).toUpperCase()}`;

    const { data, error } = await supabaseAdmin
      .from("orders")
      .insert({
        order_number: orderNumber,
        minecraft_username: username,
        minecraft_edition: edition,
        rank_slug: rank,
        rank_price: rankPrice,
      })
      .select(
        "order_number, minecraft_username, minecraft_edition, rank_slug, rank_price, payment_status, created_at"
      )
      .single();

    if (error) {
      console.error("Supabase order error:", error);

      return NextResponse.json(
        { error: "Gagal menyimpan pesanan." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Pesanan berhasil dibuat.",
        order: data,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create order error:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
