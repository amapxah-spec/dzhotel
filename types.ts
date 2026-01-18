
export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  size: string;
  amenities: string[];
  imageUrl: string;
  category: 'Standard' | 'Deluxe' | 'Suite' | 'Family';
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
