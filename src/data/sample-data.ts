import { Category, Product } from '@/types';

export const categories: Category[] = [
  { id: '1', name: 'Baby Clothing', slug: 'baby-clothing', imageUrl: 'https://images.unsplash.com/photo-1515488487632-61f6971a9381?w=500&q=80' },
  { id: '2', name: 'Baby Diapers & Wipes', slug: 'baby-diapers-wipes', imageUrl: 'https://images.unsplash.com/photo-1560851631-016462719a4e?w=500&q=80' },
  { id: '3', name: 'Baby Feeding Products', slug: 'baby-feeding', imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&q=80' },
  { id: '4', name: 'Baby Toys', slug: 'baby-toys', imageUrl: 'https://images.unsplash.com/photo-1532330393533-443990a51d10?w=500&q=80' },
  { id: '5', name: 'Baby Care & Hygiene', slug: 'baby-care-hygiene', imageUrl: 'https://images.unsplash.com/photo-1544126592-807daf21565c?w=500&q=80' },
  { id: '6', name: "Children's Clothing", slug: 'children-clothing', imageUrl: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=500&q=80' },
  { id: '7', name: "Children's Shoes", slug: 'children-shoes', imageUrl: 'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=500&q=80' },
  { id: '8', name: "Women's Fashion", slug: 'womens-fashion', imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&q=80' },
  { id: '9', name: 'Maternity Products', slug: 'maternity-products', imageUrl: 'https://images.unsplash.com/photo-1551028150-64b9f398f678?w=500&q=80' },
  { id: '10', name: 'Bags & Accessories', slug: 'bags-accessories', imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80' },
  { id: '11', name: 'Beauty & Personal Care', slug: 'beauty-personal-care', imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=500&q=80' },
  { id: '12', name: 'Family Essentials', slug: 'family-essentials', imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&q=80' },
];

export const products: Product[] = [
  // Baby Clothing
  {
    id: 'p1',
    name: 'Organic Cotton Baby Onesie (Pack of 3)',
    slug: 'organic-cotton-baby-onesie',
    description: 'Soft and breathable 100% organic cotton onesies for your little one. Features easy-snap buttons for quick diaper changes and expandable necklines for easy dressing. Machine washable and durable for everyday wear.',
    price: 6500,
    compareAtPrice: 8500,
    categoryId: '1',
    sku: 'BC-001',
    isFeatured: true,
    isNewArrival: true,
    stockQuantity: 50,
    lowStockThreshold: 10,
    createdAt: new Date().toISOString(),
    images: [
      { id: 'i1', productId: 'p1', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&q=80', isMain: true }
    ]
  },
  {
    id: 'p2',
    name: 'Floral Print Toddler Dress',
    slug: 'floral-print-toddler-dress',
    description: 'Beautiful floral print dress for toddlers, perfect for special occasions or daily wear. Made with soft cotton-blend fabric for ultimate comfort.',
    price: 4200,
    categoryId: '1',
    sku: 'BC-002',
    isFeatured: false,
    isNewArrival: true,
    stockQuantity: 30,
    lowStockThreshold: 5,
    createdAt: new Date().toISOString(),
    images: [
      { id: 'i2', productId: 'p2', url: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500&q=80', isMain: true }
    ]
  },
  // Diapers
  {
    id: 'p3',
    name: 'Premium Soft Diapers - Jumbo Pack',
    slug: 'premium-soft-diapers-jumbo',
    description: 'Ultra-absorbent diapers with a wetness indicator and leak protection for up to 12 hours. Hypoallergenic and free from harsh chemicals.',
    price: 12500,
    compareAtPrice: 14000,
    categoryId: '2',
    sku: 'BD-001',
    isFeatured: true,
    isNewArrival: false,
    stockQuantity: 100,
    lowStockThreshold: 20,
    createdAt: new Date().toISOString(),
    images: [
      { id: 'i3', productId: 'p3', url: 'https://images.unsplash.com/photo-1560851631-016462719a4e?w=500&q=80', isMain: true }
    ]
  },
  // Toys
  {
    id: 'p4',
    name: 'Educational Wooden Building Blocks',
    slug: 'wooden-building-blocks',
    description: 'Classic wooden building blocks set for toddlers. Promotes motor skills and creativity. Made with non-toxic paints and sustainable wood.',
    price: 7800,
    categoryId: '4',
    sku: 'BT-001',
    isFeatured: true,
    isNewArrival: true,
    stockQuantity: 25,
    lowStockThreshold: 5,
    createdAt: new Date().toISOString(),
    images: [
      { id: 'i4', productId: 'p4', url: 'https://images.unsplash.com/photo-1532330393533-443990a51d10?w=500&q=80', isMain: true }
    ]
  },
  // Women's Fashion
  {
    id: 'p5',
    name: 'Elegant Maternity Maxi Dress',
    slug: 'maternity-maxi-dress',
    description: 'Stay stylish and comfortable during pregnancy with this elegant maxi dress. Stretchy fabric accommodates your growing bump.',
    price: 15500,
    categoryId: '9',
    sku: 'WM-001',
    isFeatured: true,
    isNewArrival: true,
    stockQuantity: 15,
    lowStockThreshold: 3,
    createdAt: new Date().toISOString(),
    images: [
      { id: 'i5', productId: 'p5', url: 'https://images.unsplash.com/photo-1551028150-64b9f398f678?w=500&q=80', isMain: true }
    ]
  },
  // Family Essentials
  {
    id: 'p6',
    name: 'Large Family First Aid Kit',
    slug: 'family-first-aid-kit',
    description: 'Comprehensive first aid kit containing 100+ essential items for home emergencies. Includes bandages, antiseptic, and more.',
    price: 9500,
    categoryId: '12',
    sku: 'FE-001',
    isFeatured: false,
    isNewArrival: false,
    stockQuantity: 40,
    lowStockThreshold: 10,
    createdAt: new Date().toISOString(),
    images: [
      { id: 'i6', productId: 'p6', url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&q=80', isMain: true }
    ]
  },
  // Beauty
  {
    id: 'p7',
    name: 'Natural Shea Butter Cream - 500g',
    slug: 'natural-shea-butter-cream',
    description: 'Pure, organic shea butter enriched with Vitamin E. Excellent for moisturizing skin and preventing stretch marks.',
    price: 3500,
    categoryId: '11',
    sku: 'BP-001',
    isFeatured: true,
    isNewArrival: false,
    stockQuantity: 60,
    lowStockThreshold: 15,
    createdAt: new Date().toISOString(),
    images: [
      { id: 'i7', productId: 'p7', url: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?w=500&q=80', isMain: true }
    ]
  }
];
