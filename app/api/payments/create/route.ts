
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import * as midtransClient from "midtrans-client";

export const runtime = "nodejs";

const serverKey = process.env.MIDTRANS_SERVER_KEY;
const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;

if (!serverKey || !clientKey) {
  throw new Error("Kredensial Midtrans belum diatur");
}

const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey,
  clientKey,
});

if (!serverKey) {
  throw new Error("MIDTRANS_SERVER_KEY belum diatur");
}

const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const orderNumber = body.order_number;

    if (
      typeof orderNumber !== "string" ||
      orderNumber.length > 50
    ) {
      return NextResponse.json(
        { error: "Nomor pesanan tidak valid." },
        { status: 400 }
      );
    }

    const { data: order, error } = await supabaseAdmin
      .from("orders")
      .select(
        "id, order_number, minecraft_username, rank_slug, rank_price, payment_status, snap_token"
      )
      .eq("order_number", orderNumber)
      .single();

    if (error || !order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    if (order.payment_status !== "pending") {
      return NextResponse.json(
        { error: "Pesanan ini tidak menunggu pembayaran." },
        { status: 400 }
      );
    }

    if (order.snap_token) {
      return NextResponse.json({
        success: true,
        token: order.snap_token,
      });
    }

    const transactionParams = {
  transaction_details: {
    order_id: order.order_number,
    gross_amount: order.rank_price,
  },
  item_details: [
    {
      id: order.rank_slug,
      price: order.rank_price,
      quantity: 1,
      name: `WESCOOT Rank ${order.rank_slug}`,
    },
  ],
  customer_details: {
    first_name: order.minecraft_username,
  },
};

const transaction = await snap.createTransaction(transactionParams);
    const { error: updateError } = await supabaseAdmin
      .from("orders")
      .update({
        snap_token: transaction.token,
        payment_provider: "midtrans",
      })
      .eq("id", order.id)
      .eq("payment_status", "pending");

    if (updateError) {
      console.error("Snap token save error:", updateError);

      return NextResponse.json(
        { error: "Gagal menyimpan token pembayaran." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      token: transaction.token,
    });
  } catch (error) {
    console.error("Midtrans create transaction error:", error);

    return NextResponse.json(
      { error: "Gagal membuat transaksi pembayaran." },
      { status: 500 }
    );
  }
}
