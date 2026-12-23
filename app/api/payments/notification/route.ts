import { NextResponse } from "next/server";
import { createHash, timingSafeEqual } from "node:crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";
import * as midtransClient from "midtrans-client";

export const runtime = "nodejs";

function isValidSignature(
  orderId: string,
  statusCode: string,
  grossAmount: string,
  receivedSignature: string,
  secret: string
) {
  const input = orderId + statusCode + grossAmount + secret;

  const expected = createHash("sha512")
    .update(input)
    .digest("hex");

  if (!/^[a-f0-9]{128}$/i.test(receivedSignature)) {
    return false;
  }

  const expectedBuffer = Buffer.from(expected, "hex");
  const receivedBuffer = Buffer.from(receivedSignature, "hex");

  return (
    expectedBuffer.length === receivedBuffer.length &&
    timingSafeEqual(expectedBuffer, receivedBuffer)
  );
}

function sameAmount(first: unknown, second: unknown) {
  const a = Number(first);
  const b = Number(second);

  return (
    Number.isFinite(a) &&
    Number.isFinite(b) &&
    Math.round(a * 100) === Math.round(b * 100)
  );
}

export async function POST(request: Request) {
  try {
    const serverKey = process.env.MIDTRANS_SERVER_KEY;

    if (!serverKey) {
      console.error("Midtrans webhook credentials are missing.");

      return NextResponse.json(
        { error: "Konfigurasi pembayaran belum lengkap." },
        { status: 500 }
      );
    }

    const body = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Notifikasi tidak valid." },
        { status: 400 }
      );
    }

    const notification = body as Record<string, unknown>;

    const orderId = notification.order_id;
    const statusCode = notification.status_code;
    const grossAmount = notification.gross_amount;
    const receivedSignature = notification.signature_key;

    if (
      typeof orderId !== "string" ||
      typeof statusCode !== "string" ||
      typeof grossAmount !== "string" ||
      typeof receivedSignature !== "string"
    ) {
      return NextResponse.json(
        { error: "Data notifikasi tidak lengkap." },
        { status: 400 }
      );
    }

    const validSignature = isValidSignature(
      orderId,
      statusCode,
      grossAmount,
      receivedSignature,
      serverKey
    );

    if (!validSignature) {
      console.error("Invalid Midtrans notification signature.");

      return NextResponse.json(
        { error: "Signature tidak valid." },
        { status: 403 }
      );
    }

    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .select(
        "id, order_number, rank_price, payment_status"
      )
      .eq("order_number", orderId)
      .maybeSingle();

    if (orderError) {
      console.error("Order lookup error:", orderError);

      return NextResponse.json(
        { error: "Gagal memeriksa pesanan." },
        { status: 500 }
      );
    }

    if (!order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    if (!sameAmount(grossAmount, order.rank_price)) {
      console.error("Notification amount does not match order.");

      return NextResponse.json(
        { error: "Nominal pembayaran tidak cocok." },
        { status: 400 }
      );
    }

    if (order.payment_status === "paid") {
      return NextResponse.json({
        success: true,
        message: "Pesanan sudah dibayar.",
      });
    }

    const authorization = Buffer.from(
  `${serverKey}:`
).toString("base64");

const statusResponse = await fetch(
  `https://api.sandbox.midtrans.com/v2/${encodeURIComponent(orderId)}/status`,
  {
    method: "GET",
    headers: {
      Authorization: `Basic ${authorization}`,
      Accept: "application/json",
    },
    cache: "no-store",
  }
);

if (!statusResponse.ok) {
  console.error(
    "Midtrans status API error:",
    statusResponse.status
  );

  return NextResponse.json(
    { error: "Gagal memverifikasi status transaksi." },
    { status: 502 }
  );
}

const transaction = await statusResponse.json();

    if (
      transaction.order_id !== order.order_number ||
      !sameAmount(transaction.gross_amount, order.rank_price) ||
      transaction.currency !== "IDR"
    ) {
      console.error("Midtrans transaction data mismatch.");

      return NextResponse.json(
        { error: "Data transaksi tidak cocok." },
        { status: 400 }
      );
    }

    const isSuccessful =
      transaction.status_code === "200" &&
      (
        transaction.transaction_status === "settlement" ||
        (
          transaction.transaction_status === "capture" &&
          transaction.fraud_status === "accept"
        )
      );

    if (!isSuccessful) {
      // Transaksi belum berhasil. Jangan tandai sebagai paid.
      return NextResponse.json({
        success: true,
        message: "Notifikasi diterima. Pembayaran belum berhasil.",
      });
    }

    const { data: updatedOrder, error: updateError } =
  await supabaseAdmin
    .from("orders")
    .update({
      payment_status: "paid",
      payment_reference: String(transaction.transaction_id),
      paid_at: new Date().toISOString(),
    })
    .eq("id", order.id)
    .in("payment_status", ["waiting", "pending"])
    .select("id, payment_status")
    .maybeSingle();

if (updateError) {
  console.error("Payment status update error:", updateError);

  return NextResponse.json(
    { error: "Gagal memperbarui status pembayaran." },
    { status: 500 }
  );
}

if (!updatedOrder) {
  return NextResponse.json(
    { error: "Status pesanan tidak berhasil diperbarui." },
    { status: 409 }
  );
}

    return NextResponse.json({
      success: true,
      message: "Pembayaran berhasil diverifikasi.",
    });
  } catch (error) {
    console.error("Midtrans notification error:", error);

    return NextResponse.json(
      { error: "Gagal memproses notifikasi pembayaran." },
      { status: 500 }
    );
  }
}
