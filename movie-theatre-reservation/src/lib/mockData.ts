import { Movie, Showtime, Seat } from '../types';

export const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Spider-Man: Beyond the Spider-Verse',
    image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800&q=80',
    duration: '2h 15m',
    rating: 'PG-13',
    genre: 'Animation, Action, Adventure',
    description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.'
  },
  {
    id: '2',
    title: 'Deadpool & Wolverine',
    image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=800&q=80',
    duration: '2h 7m',
    rating: 'R',
    genre: 'Action, Comedy, Sci-Fi',
    description: 'Wolverine is recovering from his injuries when he crosses paths with the loudmouth Deadpool.'
  },
  {
    id: '3',
    title: 'Gladiator II',
    image: 'https://images.unsplash.com/photo-1599739291060-4578e77dac5d?w=800&q=80',
    duration: '2h 28m',
    rating: 'R',
    genre: 'Action, Adventure, Drama',
    description: 'After his home is conquered by the tyrannical emperors who now lead Rome, Lucius is forced to enter the Colosseum.'
  }
];

const generateSeats = (): Seat[] => {
  const seats: Seat[] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const cols = 12;

  rows.forEach((row, rowIndex) => {
    for (let col = 1; col <= cols; col++) {
      const isVIP = row === 'G'; // Row G is VIP (Executive)
      seats.push({
        id: `${row}${col}`,
        row,
        number: col,
        status: Math.random() > 0.9 ? 'occupied' : 'available',
        price: isVIP ? 120 : 80,
        tier: isVIP ? 'Executive' : 'Standard'
      });
    }
  });
  return seats;
};

export const SHOWTIMES: Showtime[] = [
  { id: 's1', movieId: '1', date: '2026-08-01', time: '13:00', hall: 'Auditorium 1', seats: generateSeats() },
  { id: 's2', movieId: '1', date: '2026-08-01', time: '15:30', hall: 'Auditorium 1', seats: generateSeats() },
  { id: 's3', movieId: '1', date: '2026-08-01', time: '19:00', hall: 'Auditorium 1', seats: generateSeats() },
  { id: 's4', movieId: '2', date: '2026-08-01', time: '14:00', hall: 'Auditorium 2', seats: generateSeats() },
  { id: 's5', movieId: '2', date: '2026-08-01', time: '18:45', hall: 'Auditorium 2', seats: generateSeats() },
  { id: 's6', movieId: '3', date: '2026-08-01', time: '16:00', hall: 'Auditorium 3', seats: generateSeats() },
  { id: 's7', movieId: '3', date: '2026-08-01', time: '20:30', hall: 'Auditorium 3', seats: generateSeats() },
];
