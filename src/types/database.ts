export const PRODUCT_CATEGORIES = [
  'Villas & Apartments',
  'Hotels & Restaurants',
  'Motorcycles & Bicycles',
  'Garden & Decoration',
  'Heating & Plumbing',
  'Refrigeration & Air Conditioning',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface SubcategoryMeta {
  name: string;
  image: string;
}

export interface CategoryMeta {
  name: ProductCategory;
  image: string;
  subcategories: SubcategoryMeta[];
}

export const CATEGORY_TREE: CategoryMeta[] = [
  {
    name: 'Villas & Apartments',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80',
    subcategories: [
      { name: 'Villas for Sale', image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=300&q=80' },
      { name: 'Villas for Rent', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=300&q=80' },
      { name: 'Apartments for Sale', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=300&q=80' },
      { name: 'Apartments for Rent', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=300&q=80' },
      { name: 'Furnished Apartments', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=300&q=80' },
      { name: 'Unfurnished Apartments', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=300&q=80' },
      { name: 'Studios', image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=300&q=80' },
      { name: 'Land and Properties', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=300&q=80' },
    ],
  },
  {
    name: 'Hotels & Restaurants',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80',
    subcategories: [
      { name: 'Hotel Equipment', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=300&q=80' },
      { name: 'Restaurant Furniture', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=300&q=80' },
      { name: 'Coffee & Espresso Machines', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80' },
      { name: 'Commercial Kitchens', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=300&q=80' },
    ],
  },
  {
    name: 'Motorcycles & Bicycles',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=400&q=80',
    subcategories: [
      { name: 'Cruiser Motorcycles', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80' },
      { name: 'Scooters', image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=300&q=80' },
      { name: 'Electric Bicycles', image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=300&q=80' },
      { name: 'Mountain Bikes', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=300&q=80' },
    ],
  },
  {
    name: 'Garden & Decoration',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80',
    subcategories: [
      { name: 'Outdoor Furniture', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=300&q=80' },
      { name: 'Planters & Pots', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=300&q=80' },
      { name: 'Garden Lighting', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=300&q=80' },
      { name: 'Interior Decor', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=300&q=80' },
    ],
  },
  {
    name: 'Heating & Plumbing',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=400&q=80',
    subcategories: [
      { name: 'Boilers & Water Heaters', image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=300&q=80' },
      { name: 'Showers & Faucets', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80' },
      { name: 'Pipes & Fittings', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=300&q=80' },
      { name: 'Radiators', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=300&q=80' },
    ],
  },
  {
    name: 'Refrigeration & Air Conditioning',
    image: 'https://images.unsplash.com/photo-1631545806609-c2f4b8c3b3d6?auto=format&fit=crop&w=400&q=80',
    subcategories: [
      { name: 'Split AC Units', image: 'https://images.unsplash.com/photo-1631545806609-c2f4b8c3b3d6?auto=format&fit=crop&w=300&q=80' },
      { name: 'Commercial Fridges', image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=300&q=80' },
      { name: 'Cold Rooms', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=300&q=80' },
      { name: 'Ventilation Systems', image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=300&q=80' },
    ],
  },
];

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  subcategory?: string | null;
  location?: string | null;
  stock_quantity: number;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
