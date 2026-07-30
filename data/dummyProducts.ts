export type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  piece: number;
  status: "Pending" | "Approved";
  sku: string;
  image?: string;
};

export const productsData: Product[] = [
  { id: 1, name: "Smart Watch Elite", category: "Digital Product", price: "$300.00", piece: 12, status: "Pending", sku: "sku1", image: "/apple.png" },
  { id: 2, name: "Fitness Tracker Pro", category: "Digital Product", price: "$150.00", piece: 12, status: "Approved", sku: "sku2", image: "/apple.png" },
  { id: 3, name: "Classic Timepiece", category: "Digital Product", price: "$450.00", piece: 12, status: "Pending", sku: "sku3", image: "/apple.png" },
  { id: 4, name: "Sport Watch", category: "Digital Product", price: "$200.00", piece: 12, status: "Pending", sku: "sku4", image: "/apple.png" },
  { id: 5, name: "Luxury Chronograph", category: "Digital Product", price: "$850.00", piece: 12, status: "Pending", sku: "sku5", image: "/apple.png" },
  { id: 6, name: "Smart Watch Lite", category: "Digital Product", price: "$120.00", piece: 12, status: "Pending", sku: "sku6", image: "/apple.png" },
  { id: 7, name: "Diving Watch", category: "Digital Product", price: "$600.00", piece: 12, status: "Pending", sku: "sku7", image: "/apple.png" },
  { id: 8, name: "Pilot Watch", category: "Digital Product", price: "$500.00", piece: 12, status: "Pending", sku: "sku8", image: "/apple.png" },
  { id: 9, name: "Minimalist Watch", category: "Digital Product", price: "$180.00", piece: 12, status: "Pending", sku: "sku9", image: "/apple.png" },
  { id: 10, name: "Digital Sport Watch", category: "Digital Product", price: "$90.00", piece: 12, status: "Pending", sku: "sku10", image: "/apple.png" },
  { id: 11, name: "Hybrid Smartwatch", category: "Digital Product", price: "$250.00", piece: 12, status: "Pending", sku: "sku11", image: "/apple.png" },
  { id: 12, name: "Premium Smart Watch", category: "Digital Product", price: "$400.00", piece: 12, status: "Pending", sku: "sku12", image: "/apple.png" },
];
