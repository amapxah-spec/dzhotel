
import { Room, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Нүүр', href: '#hero' },
  { label: 'Өрөөнүүд', href: '#rooms' },
  { label: 'Үйлчилгээ', href: '#services' },
  { label: 'Байршил', href: '#location' },
  { label: 'Холбоо барих', href: '#contact' },
];

export const ROOMS: Room[] = [
  {
    id: '1',
    name: 'Standard Twin Room',
    description: 'Орчин үеийн тохилог интерьер бүхий хоёр ортой өрөө.',
    price: 150000,
    capacity: 2,
    size: '28m²',
    category: 'Standard',
    amenities: ['Wi-Fi', 'TV', 'Mini Bar', 'Air Condition'],
    imageUrl: 'https://picsum.photos/seed/room1/800/600',
  },
  {
    id: '2',
    name: 'Deluxe King Room',
    description: 'Гайхалтай харагдац бүхий өргөн уудам хаан хэмжээтэй ортой өрөө.',
    price: 280000,
    capacity: 2,
    size: '42m²',
    category: 'Deluxe',
    amenities: ['Wi-Fi', 'TV', 'Mini Bar', 'Bathtub', 'Balcony'],
    imageUrl: 'https://picsum.photos/seed/room2/800/600',
  },
  {
    id: '3',
    name: 'Luxury Family Suite',
    description: 'Гэр бүлээрээ тухлахад зориулсан 2 унтлагын өрөө бүхий люкс өрөө.',
    price: 450000,
    capacity: 4,
    size: '65m²',
    category: 'Family',
    amenities: ['Wi-Fi', 'Kitchen', 'Living Room', '2 Bathrooms', 'Mountain View'],
    imageUrl: 'https://picsum.photos/seed/room3/800/600',
  },
  {
    id: '4',
    name: 'Presidential Suite',
    description: 'Дээд зэрэглэлийн тав тухыг мэдрүүлэх хааны люкс өрөө.',
    price: 850000,
    capacity: 2,
    size: '120m²',
    category: 'Suite',
    amenities: ['Private Pool', 'Butler Service', 'Jacuzzi', 'Full Bar', 'Panoramic View'],
    imageUrl: 'https://picsum.photos/seed/room4/800/600',
  },
];
