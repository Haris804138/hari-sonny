import { NextRequest, NextResponse } from "next/server";
import { getOrders } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { pathname } = new URL(request.url);
  const id = pathname.split("/").filter(Boolean).pop();

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const orders = await getOrders();
  const order = orders.find((item) => item.id === id);

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json(order);
}
