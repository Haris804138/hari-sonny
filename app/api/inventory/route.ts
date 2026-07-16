import { NextRequest, NextResponse } from "next/server";
import { getInventory, saveInventory } from "@/lib/db";

export async function GET() {
  const inventory = await getInventory();
  return NextResponse.json(inventory);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { productName, sku, quantity, reorderLevel, status } = body;

  if (!productName || !sku || quantity === undefined || reorderLevel === undefined || !status) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!(["In Stock", "Low Stock", "Out of Stock"].includes(status))) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const inventory = await getInventory();
  const newItem = {
    id: inventory.length === 0 ? 1 : Math.max(...inventory.map((item) => item.id)) + 1,
    productName,
    sku,
    quantity,
    reorderLevel,
    status,
    lastUpdated: new Date().toISOString(),
  };

  inventory.push(newItem);
  await saveInventory(inventory);
  return NextResponse.json(newItem, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { id, quantity, status } = body;

  if (!id || quantity === undefined || !status) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!(["In Stock", "Low Stock", "Out of Stock"].includes(status))) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const inventory = await getInventory();
  const index = inventory.findIndex((item) => item.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Inventory item not found" }, { status: 404 });
  }

  const updatedItem = {
    ...inventory[index],
    quantity,
    status,
    lastUpdated: new Date().toISOString(),
  };

  inventory[index] = updatedItem;
  await saveInventory(inventory);
  return NextResponse.json(updatedItem);
}

export async function DELETE(request: NextRequest) {
  const body = await request.json();
  const { id } = body;

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const inventory = await getInventory();
  const filtered = inventory.filter((item) => item.id !== id);

  await saveInventory(filtered);
  return NextResponse.json({ success: true });
}
