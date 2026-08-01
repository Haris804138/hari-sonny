import CategoryShowcase from '@/components/Dashboard/CategoryShowcase';

const menProducts = [
  {
    name: 'Apex Tailored Coat',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    status: 'Live' as const,
    stock: 34,
    sold: 76,
    active: 8,
    outOfStock: 2,
  },
  {
    name: 'Northstar Knit',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    status: 'Trending' as const,
    stock: 18,
    sold: 94,
    active: 6,
    outOfStock: 1,
  },
  {
    name: 'Monarch Runner',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    status: 'Restock' as const,
    stock: 12,
    sold: 58,
    active: 5,
    outOfStock: 3,
  },
  {
    name: 'Harbor Denim',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    status: 'Low stock' as const,
    stock: 7,
    sold: 41,
    active: 4,
    outOfStock: 4,
  },
];

export default function MenDashboardPage() {
  return (
    <CategoryShowcase
      category="Men"
      title="Men's Collection"
      intro="Elevated essentials with premium movement and sharp inventory balance."
      heroImage="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=80"
      accent="text-amber-100"
      products={menProducts}
    />
  );
}
