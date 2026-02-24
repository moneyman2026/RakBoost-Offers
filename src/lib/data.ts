import type { Product, Category, Video } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getPlaceholderImage = (id: string) => {
  const image = PlaceHolderImages.find(p => p.id === id);
  if (!image) {
    return { id: 'not-found', url: 'https://picsum.photos/seed/not-found/600/800', alt: 'Placeholder', aiHint: 'placeholder' };
  }
  return { id, url: image.imageUrl, alt: image.description, aiHint: image.imageHint };
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Immerse yourself in sound with these state-of-the-art noise-cancelling headphones. Featuring up to 30 hours of battery life, crystal-clear audio, and a comfortable, lightweight design for all-day wear.',
    price: 249.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviewCount: 1250,
    category: 'tech',
    images: [
      getPlaceholderImage('product-1'),
      getPlaceholderImage('product-2'),
      getPlaceholderImage('product-3'),
    ],
    specs: [
      { name: 'Battery Life', value: '30 hours' },
      { name: 'Connectivity', value: 'Bluetooth 5.0' },
      { name: 'Weight', value: '250g' },
    ],
    affiliateLink: '#',
  },
  {
    id: '2',
    name: '4K Action Camera',
    description: 'Capture your adventures in stunning 4K. This rugged, waterproof action camera is built to withstand the elements. Features include electronic image stabilization, a touch screen, and various shooting modes.',
    price: 199.99,
    rating: 4.6,
    reviewCount: 890,
    category: 'tech',
    images: [
      getPlaceholderImage('product-4'),
      getPlaceholderImage('product-5'),
    ],
    specs: [
      { name: 'Video Resolution', value: '4K at 60fps' },
      { name: 'Waterproof', value: 'Up to 10m' },
      { name: 'Stabilization', value: 'EIS 2.0' },
    ],
    affiliateLink: '#',
  },
  {
    id: '3',
    name: 'Smart Fitness Tracker',
    description: 'Track your health and fitness goals with this sleek smart tracker. Monitors heart rate, sleep, steps, and more. Connects to your smartphone for notifications and GPS tracking.',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.5,
    reviewCount: 2300,
    category: 'health',
    images: [
      getPlaceholderImage('product-2'),
    ],
    specs: [
      { name: 'Display', value: 'AMOLED' },
      { name: 'Sensors', value: 'Heart Rate, SpO2' },
      { name: 'Water Resistance', value: '5 ATM' },
    ],
    affiliateLink: '#',
  },
  {
    id: '4',
    name: 'Portable Espresso Maker',
    description: 'Enjoy delicious espresso anywhere. This compact, hand-powered espresso maker is perfect for travel, camping, or the office. No batteries or electricity needed.',
    price: 54.95,
    rating: 4.9,
    reviewCount: 980,
    category: 'home',
    images: [
      getPlaceholderImage('product-6'),
    ],
    specs: [
      { name: 'Size', value: '175mm' },
      { name: 'Weight', value: '360g' },
      { name: 'Capacity', value: '80ml water tank' },
    ],
    affiliateLink: '#',
  },
  {
    id: '5',
    name: 'Classic Chronograph Watch',
    description: 'A timeless timepiece that combines classic design with modern functionality. Stainless steel case, leather strap, and a precision quartz movement.',
    price: 159.00,
    rating: 4.7,
    reviewCount: 540,
    category: 'fashion',
    images: [
      getPlaceholderImage('product-7'),
      getPlaceholderImage('product-8'),
    ],
    specs: [
      { name: 'Movement', value: 'Quartz Chronograph' },
      { name: 'Case Material', value: 'Stainless Steel' },
      { name: 'Water Resistance', value: '50m' },
    ],
    affiliateLink: '#',
  },
  {
    id: '6',
    name: 'Smart LED Light Strip',
    description: 'Transform any room with customizable lighting. This 5-meter LED strip offers 16 million colors, app control, and syncs with music. Easy to install with adhesive backing.',
    price: 25.99,
    originalPrice: 39.99,
    rating: 4.4,
    reviewCount: 3120,
    category: 'home',
    images: [
      getPlaceholderImage('product-1'),
    ],
    specs: [
      { name: 'Length', value: '5 meters' },
      { name: 'Control', value: 'App & Voice Assistant' },
      { name: 'Colors', value: 'RGB (16 million)' },
    ],
    affiliateLink: '#',
  },
    {
    id: '7',
    name: 'Mechanical Gaming Keyboard',
    description: 'Gain a competitive edge with this mechanical gaming keyboard. Featuring responsive switches, customizable RGB backlighting, and a durable aluminum frame.',
    price: 119.99,
    rating: 4.8,
    reviewCount: 1500,
    category: 'tech',
    images: [getPlaceholderImage('product-5')],
    specs: [
      { name: 'Switch Type', value: 'Mechanical Brown' },
      { name: 'Backlighting', value: 'Per-key RGB' },
      { name: 'Layout', value: 'Full-size' },
    ],
    affiliateLink: '#',
  },
  {
    id: '8',
    name: 'Lightweight Running Shoes',
    description: 'Experience comfort and performance with these lightweight running shoes. Breathable mesh upper and a cushioned sole provide support for miles.',
    price: 95.50,
    rating: 4.6,
    reviewCount: 780,
    category: 'fashion',
    images: [getPlaceholderImage('product-8')],
    specs: [
      { name: 'Upper Material', value: 'Engineered Mesh' },
      { name: 'Midsole', value: 'High-rebound foam' },
      { name: 'Use', value: 'Road Running' },
    ],
    affiliateLink: '#',
  },
];

export const categories: Category[] = [
  {
    id: '1',
    name: 'Tech',
    slug: 'tech',
    image: getPlaceholderImage('category-tech'),
  },
  {
    id: '2',
    name: 'Fashion',
    slug: 'fashion',
    image: getPlaceholderImage('category-fashion'),
  },
  {
    id: '3',
    name: 'Home',
    slug: 'home',
    image: getPlaceholderImage('category-home'),
  },
  {
    id: '4',
    name: 'Health',
    slug: 'health',
    image: getPlaceholderImage('category-health'),
  },
];

export const videos: Video[] = [
  {
    id: '1',
    title: 'Top 5 Tech Gadgets You Must Have!',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: '2',
    title: 'Unboxing the new Smart Fitness Tracker',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: '3',
    title: 'How to Style a Chronograph Watch',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
    {
    id: '4',
    title: '4K Action Camera - Is it worth it?',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: '5',
    title: 'The Ultimate Smart Home Setup',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
];
