import fs from "fs/promises";
import path from "path";

export type Status = "Active" | "Suspended" | "Deactivated";

type Permissions = {
  active: boolean;
  reports: boolean;
  edit: boolean;
  orders: boolean;
};

export type AdminRecord = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: Status;
  avatar: string;
  permissions: Permissions;
};

export type VendorRecord = {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "Active" | "Inactive";
};

const dataDir = path.join(process.cwd(), "data");
const adminStore = path.join(dataDir, "admins.json");
const vendorStore = path.join(dataDir, "vendors.json");

async function ensureDataDir() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch {
    // ignore
  }
}

async function readStore<T>(file: string, fallback: T[]): Promise<T[]> {
  await ensureDataDir();

  try {
    const json = await fs.readFile(file, "utf8");
    return JSON.parse(json) as T[];
  } catch (error) {
    await writeStore(file, fallback);
    return fallback;
  }
}

async function writeStore<T>(file: string, payload: T[]) {
  await ensureDataDir();
  await fs.writeFile(file, JSON.stringify(payload, null, 2), "utf8");
}

const defaultAdmins: AdminRecord[] = [
  {
    id: 1,
    name: "John Doe",
    email: "johndoe@gmail.com",
    role: "Super Admin",
    status: "Active",
    avatar: "/pic4.png",
    permissions: { active: true, reports: true, edit: true, orders: true },
  },
  {
    id: 2,
    name: "Andrew Chen",
    email: "andrewchen@gmail.com",
    role: "Editor",
    status: "Active",
    avatar: "/pic1.png",
    permissions: { active: true, reports: false, edit: true, orders: false },
  },
  {
    id: 3,
    name: "Aaliyah Johnson",
    email: "aliyah@gmail.com",
    role: "Viewer",
    status: "Suspended",
    avatar: "/pic3.png",
    permissions: { active: false, reports: false, edit: false, orders: false },
  },
  {
    id: 4,
    name: "Kevin Harris",
    email: "kevin@gmail.com",
    role: "Admin",
    status: "Deactivated",
    avatar: "/pic4.png",
    permissions: { active: false, reports: true, edit: false, orders: true },
  },
];

const defaultVendors: VendorRecord[] = [
  {
    id: 1,
    name: "Horizon Supplies",
    company: "Horizon Supplies Ltd",
    email: "contact@horizon-supplies.com",
    phone: "+1 212 555 0148",
    status: "Active",
  },
  {
    id: 2,
    name: "BrightSource",
    company: "BrightSource Trading",
    email: "sales@brightsource.com",
    phone: "+1 212 555 0192",
    status: "Active",
  },
];

function nextId(items: { id: number }[]) {
  return items.length === 0 ? 1 : Math.max(...items.map((item) => item.id)) + 1;
}

export async function getAdmins() {
  return readStore<AdminRecord>(adminStore, defaultAdmins);
}

export async function saveAdmins(admins: AdminRecord[]) {
  return writeStore(adminStore, admins);
}

export async function getVendors() {
  return readStore<VendorRecord>(vendorStore, defaultVendors);
}

export async function saveVendors(vendors: VendorRecord[]) {
  return writeStore(vendorStore, vendors);
}

export function createAdmin(input: Omit<AdminRecord, "id">): AdminRecord {
  return { id: 0, ...input };
}

export function createVendor(input: Omit<VendorRecord, "id">): VendorRecord {
  return { id: 0, ...input };
}
