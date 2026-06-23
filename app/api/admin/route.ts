import { NextRequest, NextResponse } from "next/server";
import { getAdmins, saveAdmins } from "@/lib/db";

export async function GET() {
  const admins = await getAdmins();
  return NextResponse.json(admins);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, role, status, avatar, permissions } = body;

  if (!name || !email || !role || !permissions) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const admins = await getAdmins();
  const newAdmin = {
    id: admins.length === 0 ? 1 : Math.max(...admins.map((admin) => admin.id)) + 1,
    name,
    email,
    role,
    status: status || "Active",
    avatar: avatar || "/pic4.png",
    permissions,
  };

  admins.push(newAdmin);
  await saveAdmins(admins);
  return NextResponse.json(newAdmin, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const { id, name, email, role, status, avatar, permissions } = body;

  if (!id || !name || !email || !role || !permissions) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const admins = await getAdmins();
  const index = admins.findIndex((admin) => admin.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Admin not found" }, { status: 404 });
  }

  const updatedAdmin = {
    ...admins[index],
    name,
    email,
    role,
    status: status || admins[index].status,
    avatar: avatar || admins[index].avatar,
    permissions,
  };

  admins[index] = updatedAdmin;
  await saveAdmins(admins);
  return NextResponse.json(updatedAdmin);
}

export async function DELETE(request: NextRequest) {
  const body = await request.json();
  const { id } = body;

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const admins = await getAdmins();
  const filtered = admins.filter((admin) => admin.id !== id);

  await saveAdmins(filtered);
  return NextResponse.json({ success: true });
}
