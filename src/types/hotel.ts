export interface Room {
  id: string;
  name: string;
  type: 'standard' | 'deluxe' | 'suite' | 'family';
  price: number;
  description: string;
  image: string;
  facilities: string[];
  size: string;
  maxGuests: number;
  available: boolean;
}

export interface Facility {
  name: string;
  icon: string;
}

export interface RoomType {
  value: string;
  label: string;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  nights: number;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}
