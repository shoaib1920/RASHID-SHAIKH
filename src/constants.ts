import { Category, Product, Testimonial } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Dehydrated Tropicals', slug: 'tropicals', image: 'https://images.unsplash.com/photo-1524594154902-2d3e50d5c1af?auto=format&fit=crop&w=400&q=80' },
  { id: '2', name: 'Dehydrated Berries', slug: 'berries', image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=400&q=80' },
  { id: '3', name: 'Dehydrated Citrus', slug: 'citrus', image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=400&q=80' },
  { id: '4', name: 'Artisanal Gift Sets', slug: 'gifting', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80' },
  { id: '5', name: 'Dehydrated Veggies', slug: 'veggies', image: 'https://images.unsplash.com/photo-1542444459-db0a2f3bacf1?auto=format&fit=crop&w=400&q=80' },
  { id: '6', name: 'Premium Mixes', slug: 'mixes', image: 'https://images.unsplash.com/photo-1502945015378-69a98b04e7f7?auto=format&fit=crop&w=400&q=80' },
];

export const BEST_SELLERS: Product[] = [
  {
    id: 'p1',
    name: 'Artisanal Dehydrated Mango Slices',
    slug: 'dehydrated-mango',
    price: 1800,
    originalPrice: 2200,
    rating: 4.9,
    reviews: 850,
    category: 'tropicals',
    image: 'https://images.unsplash.com/photo-1542444459-db0a2f3bacf1?auto=format&fit=crop&w=800&q=80',
    isBestSeller: true
  },
  {
    id: 'p2',
    name: 'Slow-Dried Sweet Pineapple Rings',
    slug: 'dehydrated-pineapple',
    price: 1450,
    rating: 4.8,
    reviews: 620,
    category: 'tropicals',
    image: 'https://images.unsplash.com/photo-1502741126161-b048400d08a5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p3',
    name: 'Infused Dehydrated Kiwi Chips',
    slug: 'dehydrated-kiwi',
    price: 1200,
    originalPrice: 1500,
    rating: 5.0,
    reviews: 310,
    category: 'tropicals',
    image: 'https://images.unsplash.com/photo-1615195679386-5045fbbb7e2a?auto=format&fit=crop&w=800&q=80',
    isNew: true
  },
  {
    id: 'p4',
    name: 'Gourmet Dehydrated Fruit Medley',
    slug: 'fruit-medley',
    price: 2500,
    rating: 4.7,
    reviews: 190,
    category: 'mixes',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Zainab Rashid',
    location: 'Karachi',
    content: 'Rashid Sheikh\'s dehydrated mangoes are a revelation! No added sugar, just pure fruit essence. My kids love them as school snacks.',
    rating: 5,
    product: 'Dehydrated Mango'
  },
  {
    id: 't2',
    name: 'Bilal Farooq',
    location: 'Lahore',
    content: 'The quality of the dehydration process is evident in the vibrant colors and intense flavors. The pineapple rings are my favorite.',
    rating: 5,
    product: 'Dehydrated Pineapple'
  },
  {
    id: 't3',
    name: 'Maria Aziz',
    location: 'Islamabad',
    content: 'Exquisite packaging and even better taste. Rashid Sheikh is now my go-to for healthy dehydrated snacks.',
    rating: 5,
    product: 'Gourmet Medley'
  }
];
