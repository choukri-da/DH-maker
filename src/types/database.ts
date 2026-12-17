export const PRODUCT_CATEGORIES = [
  'Home Accessories',
  'Car Accessories',
  'Cleaning & Laundry',
  'Kitchen Accessories',
  'Garden & Outdoor',
  'Tools & DIY',
  'Heating & Cooling',
  'Plumbing & Bathroom',
  'Motorcycle & Bicycle',
  'Electronics & Security',
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export interface SubcategoryMeta {
  name: string;
  image: string;
}

export interface CategoryMeta {
  name: ProductCategory;
  slug: string;
  image: string;
  description: string;
  subcategories: SubcategoryMeta[];
}

export const CATEGORY_TREE: CategoryMeta[] = [
  {
    name: 'Home Accessories',
    slug: 'home-accessories',
    description: 'Organisation, rangement et petits accessoires pratiques pour la maison.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Clothes Hangers', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=400&q=80' },
      { name: 'Storage & Organisers', image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=400&q=80' },
      { name: 'Cleaning Accessories', image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=400&q=80' },
      { name: 'Home Decoration', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=400&q=80' },
      { name: 'Lighting', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    name: 'Car Accessories',
    slug: 'car-accessories',
    description: 'Équipez, protégez et entretenez votre voiture avec les bons accessoires.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Car Mats & Covers', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80' },
      { name: 'Phone Holders & Chargers', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=400&q=80' },
      { name: 'Car Cleaning Products', image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=400&q=80' },
      { name: 'Interior Accessories', image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=400&q=80' },
      { name: 'Exterior Accessories', image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    name: 'Cleaning & Laundry',
    slug: 'cleaning-laundry',
    description: 'Machines et équipements pour le lavage et le nettoyage.',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Washing Machines', image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=400&q=80' },
      { name: 'Pressure Washers', image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=400&q=80' },
      { name: 'Vacuum Cleaners', image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=400&q=80' },
      { name: 'Steam Cleaners', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80' },
      { name: 'Dryers & Irons', image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    name: 'Kitchen Accessories',
    slug: 'kitchen-accessories',
    description: 'Ustensiles, rangement et petits appareils pour la cuisine.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Kitchen Utensils', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80' },
      { name: 'Small Appliances', image: 'https://images.unsplash.com/photo-1556911261-6bd341186b2f?auto=format&fit=crop&w=400&q=80' },
      { name: 'Food Storage', image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=400&q=80' },
      { name: 'Coffee & Tea', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    name: 'Garden & Outdoor',
    slug: 'garden-outdoor',
    description: 'Accessoires, outils et équipements pour vos espaces extérieurs.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Garden Tools', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&q=80' },
      { name: 'Outdoor Furniture', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80' },
      { name: 'Watering Equipment', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=400&q=80' },
      { name: 'Outdoor Lighting', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    name: 'Tools & DIY',
    slug: 'tools-diy',
    description: 'Outils et matériel pour réparer, installer et bricoler.',
    image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Power Tools', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80' },
      { name: 'Hand Tools', image: 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?auto=format&fit=crop&w=400&q=80' },
      { name: 'Workshop Equipment', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=80' },
      { name: 'Electrical Supplies', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80' },
    ],
  },

  {
    name: 'Heating & Cooling',
    slug: 'heating-cooling',
    description: 'Climatisez et chauffez vos espaces avec des appareils et accessoires adaptés.',
    image: 'https://images.unsplash.com/photo-1631545806609-7e3c6b4c9e8b?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Air Conditioners', image: 'https://images.unsplash.com/photo-1631545806609-7e3c6b4c9e8b?auto=format&fit=crop&w=400&q=80' },
      { name: 'Fans & Ventilation', image: 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?auto=format&fit=crop&w=400&q=80' },
      { name: 'Heaters', image: 'https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=400&q=80' },
      { name: 'AC Accessories', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    name: 'Plumbing & Bathroom',
    slug: 'plumbing-bathroom',
    description: 'Robinetterie, accessoires de salle de bain et matériel de plomberie.',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Faucets & Taps', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=400&q=80' },
      { name: 'Shower Accessories', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=400&q=80' },
      { name: 'Bathroom Storage', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=400&q=80' },
      { name: 'Pipes & Fittings', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    name: 'Motorcycle & Bicycle',
    slug: 'motorcycle-bicycle',
    description: 'Accessoires, pièces et équipements pour motos et vélos.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Motorcycle Accessories', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=400&q=80' },
      { name: 'Bicycle Accessories', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=400&q=80' },
      { name: 'Helmets & Protection', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=400&q=80' },
      { name: 'Parts & Maintenance', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=400&q=80' },
    ],
  },
  {
    name: 'Electronics & Security',
    slug: 'electronics-security',
    description: 'Petits équipements électroniques, surveillance et sécurité.',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=85',
    subcategories: [
      { name: 'Cameras & Surveillance', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&q=80' },
      { name: 'Smart Home', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&q=80' },
      { name: 'Cables & Chargers', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80' },
      { name: 'Small Electronics', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80' },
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
