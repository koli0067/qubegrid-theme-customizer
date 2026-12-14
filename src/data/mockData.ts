import { Product, ThemeConfig } from '@/types/theme';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Classic Cable-Knit Sweater',
    price: 68.00,
    category: 'Apparel',
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-2',
    name: 'Tailored Wool Blend Coat',
    price: 145.00,
    category: 'Outerwear',
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-3',
    name: 'Heritage Leather Boots',
    price: 189.00,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-4',
    name: 'Merino Ribbed Beanie',
    price: 32.00,
    category: 'Accessories',
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-5',
    name: 'Minimalist Leather Tote',
    price: 120.00,
    category: 'Bags',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-6',
    name: 'Everyday Cotton Oxford Shirt',
    price: 55.00,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-7',
    name: 'Chronograph Minimal Watch',
    price: 210.00,
    category: 'Accessories',
    badge: 'Limited',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-8',
    name: 'Suede Everyday Sneakers',
    price: 95.00,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
  },
];

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  general: {
    storeName: 'QUBE STORE',
    primaryColor: '#2563eb',
    secondaryColor: '#0f172a',
    font: 'Inter',
  },
  header: {
    logoUrl: '',
    showAnnouncementBar: true,
    announcementText: 'Free Shipping on all orders over $75 • Use code WINTER50',
    menuItems: [
      { id: 'nav-1', label: 'Home', url: '#' },
      { id: 'nav-2', label: 'Shop', url: '#shop' },
      { id: 'nav-3', label: 'New Arrivals', url: '#new' },
      { id: 'nav-4', label: 'About', url: '#about' },
      { id: 'nav-5', label: 'Contact', url: '#contact' },
    ],
  },
  hero: {
    enabled: true,
    heading: 'Discover Our Winter Collection',
    subheading: 'Elevate your seasonal wardrobe with premium, thoughtfully crafted outerwear and knitwear. Limited time offer.',
    backgroundImageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80',
    buttonText: 'Shop Winter Collection',
    buttonUrl: '#collections',
  },
  featuredProducts: {
    enabled: true,
    sectionHeading: 'Featured Products',
    productsToShow: 4,
    selectedProductIds: ['prod-1', 'prod-2', 'prod-3', 'prod-4'],
  },
  footer: {
    description: 'Your ultimate lifestyle & apparel destination. Crafted with quality, designed for everyday comfort.',
    socialLinks: [
      { id: 'soc-1', platform: 'facebook', url: 'https://facebook.com' },
      { id: 'soc-2', platform: 'instagram', url: 'https://instagram.com' },
      { id: 'soc-3', platform: 'twitter', url: 'https://twitter.com' },
    ],
    copyrightText: '© 2026 Qube Store. All rights reserved.',
  },
  sectionOrder: ['hero', 'products'],
};