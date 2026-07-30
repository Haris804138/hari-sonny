import CategoryShowcase from '@/components/Dashboard/CategoryShowcase';

const womenProducts = [
  {
    name: 'Luna Evening Silk',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    status: 'Live' as const,
    stock: 29,
    sold: 83,
    active: 7,
    outOfStock: 2,
  },
  {
    name: 'Velora Layer',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    status: 'Trending' as const,
    stock: 15,
    sold: 92,
    active: 6,
    outOfStock: 1,
  },
  {
    name: 'Cleo Signature Bag',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    status: 'Restock' as const,
    stock: 10,
    sold: 57,
    active: 5,
    outOfStock: 3,
  },
  {
    name: 'Aura Knit Set',
    image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80',
    status: 'Low stock' as const,
    stock: 6,
    sold: 38,
    active: 4,
    outOfStock: 4,
  },
];

export default function WomenDashboardPage() {
  return (
    <CategoryShowcase
      category="Women"
      title="Women's Collection"
      intro="Refined silhouettes with rich storytelling and fast-moving inventory."
      heroImage="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=80"
      accent="text-pink-100"
      products={womenProducts}
    />
  );
}
