import { NextRequest, NextResponse } from "next/server";
import { getOrders, saveOrders } from "@/lib/db";

export async function GET() {
  const orders = await getOrders();
  return NextResponse.json(orders);
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { id, status } = body;

  if (!id || !status) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!(["Processed", "Delivered", "Shipped"].includes(status))) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const orders = await getOrders();
  const index = orders.findIndex((order) => order.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const updatedOrder = {
    ...orders[index],
    status,
  };

  orders[index] = updatedOrder;
  await saveOrders(orders);
  return NextResponse.json(updatedOrder);
}
