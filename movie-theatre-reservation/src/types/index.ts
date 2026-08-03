export type SeatStatus = 'available' | 'selected' | 'occupied' | 'reserved' | 'out-of-order';

export interface Seat {
  id: string;
  row: string;
  number: number;
  status: SeatStatus;
  price: number;
  tier: 'Standard' | 'VIP' | 'Executive';
  lastStatusChange?: number;
}

export interface Movie {
  id: string;
  title: string;
  image: string;
  duration: string;
  rating: string;
  description: string;
  genre: string;
}

export interface Showtime {
  id: string;
  movieId: string;
  time: string;
  date: string;
  hall: string;
  seats: Seat[];
}

export interface Booking {
  id: string;
  showtimeId: string;
  movieId: string;
  movieTitle: string;
  date: string;
  time: string;
  hall: string;
  seats: string[];
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  paymentMethod: 'MoMo' | 'Card';
  provider?: string;
  totalPrice: number;
  timestamp: number;
}
