import { NextRequest, NextResponse } from "next/server";
import { getVendors, saveVendors } from "@/lib/db";

export async function GET() {
  const vendors = await getVendors();
  return NextResponse.json(vendors);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, company, email, phone, status } = body;

  if (!name || !company || !email || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const vendors = await getVendors();
  const newVendor = {
    id: vendors.length === 0 ? 1 : Math.max(...vendors.map((item) => item.id)) + 1,
    name,
    company,
    email,
    phone,
    status: status || "Active",
  };

  vendors.push(newVendor);
  await saveVendors(vendors);
  return NextResponse.json(newVendor, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { id, name, company, email, phone, status } = body;

  if (!id || !name || !company || !email || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const vendors = await getVendors();
  const index = vendors.findIndex((vendor) => vendor.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Vendor not found" }, { status: 404 });
  }

  const updatedVendor = {
    ...vendors[index],
    name,
    company,
    email,
    phone,
    status: status || vendors[index].status,
  };

  vendors[index] = updatedVendor;
  await saveVendors(vendors);
  return NextResponse.json(updatedVendor);
}

export async function DELETE(request: NextRequest) {
  const body = await request.json();
  const { id } = body;

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const vendors = await getVendors();
  const filtered = vendors.filter((vendor) => vendor.id !== id);

  await saveVendors(filtered);
  return NextResponse.json({ success: true });
}
