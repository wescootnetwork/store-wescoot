
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const orderNumber =
      typeof body.order_number === "string"
        ? body.order_number.trim().toUpperCase()
        : "";

    const username =
      typeof body.minecraft_username === "string"
        ? body.minecraft_username.trim()
        : "";

    if (
      !orderNumber ||
      !username ||
      orderNumber.length > 60 ||
      username.length > 17
    ) {
      return NextResponse.json(
        { error: "Nomor pesanan dan username wajib diisi." },
        { status: 400 }
      );
    }

    const { data: order, error } = await supabaseAdmin
      .from("orders")
      .select(
        "order_number, minecraft_username, minecraft_edition, rank_slug, rank_price, payment_status, created_at, paid_at"
      )
      .eq("order_number", orderNumber)
      .eq("minecraft_username", username)
      .maybeSingle();

    if (error) {
      console.error("Order lookup error:", error);

      return NextResponse.json(
        { error: "Gagal mencari pesanan." },
        { status: 500 }
      );
    }

    if (!order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan. Periksa nomor pesanan dan username." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        order: {
          order_number: order.order_number,
          minecraft_username: order.minecraft_username,
          minecraft_edition: order.minecraft_edition,
          rank_slug: order.rank_slug,
          rank_price: order.rank_price,
          payment_status: order.payment_status,
          created_at: order.created_at,
          paid_at: order.paid_at,
        },
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Order lookup error:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
