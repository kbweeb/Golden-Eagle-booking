'use client';

import { useState, useEffect } from 'react';
import { Showtime, Seat, Booking, SeatStatus } from '../types';
import { SHOWTIMES } from '../lib/mockData';

export function useReservation() {
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [selectedShowtimeId, setSelectedShowtimeId] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedShowtimes = localStorage.getItem('movie_showtimes');
    const savedBookings = localStorage.getItem('movie_bookings');

    if (savedShowtimes) {
      setShowtimes(JSON.parse(savedShowtimes));
    } else {
      setShowtimes(SHOWTIMES);
      localStorage.setItem('movie_showtimes', JSON.stringify(SHOWTIMES));
    }

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  // Save showtimes to localStorage whenever they change
  useEffect(() => {
    if (showtimes.length > 0) {
      localStorage.setItem('movie_showtimes', JSON.stringify(showtimes));
    }
  }, [showtimes]);

  // Save bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('movie_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Handle reservation timeouts
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const timeout = 5 * 60 * 1000; // 5 minutes

      setShowtimes(prev => prev.map(st => ({
        ...st,
        seats: st.seats.map(seat => {
          if (seat.status === 'reserved' && seat.lastStatusChange && (now - seat.lastStatusChange > timeout)) {
            return { ...seat, status: 'available', lastStatusChange: undefined };
          }
          return seat;
        })
      })));
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const selectShowtime = (id: string) => {
    setSelectedShowtimeId(id);
    setSelectedSeats([]);
  };

  const toggleSeatSelection = (seatId: string) => {
    if (!selectedShowtimeId) return;

    const currentShowtime = showtimes.find(s => s.id === selectedShowtimeId);
    if (!currentShowtime) return;

    const seat = currentShowtime.seats.find(s => s.id === seatId);
    if (!seat || seat.status === 'occupied' || seat.status === 'out-of-order') return;
    
    // Check if it's reserved by someone else (in a real app, we'd check a user ID)
    if (seat.status === 'reserved' && !selectedSeats.includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(id => id !== seatId));
      updateSeatStatus(selectedShowtimeId, seatId, 'available');
    } else {
      setSelectedSeats(prev => [...prev, seatId]);
      updateSeatStatus(selectedShowtimeId, seatId, 'reserved');
    }
  };

  const updateSeatStatus = (showtimeId: string, seatId: string, status: SeatStatus) => {
    setShowtimes(prev => prev.map(st => {
      if (st.id !== showtimeId) return st;
      return {
        ...st,
        seats: st.seats.map(s => {
          if (s.id !== seatId) return s;
          return { ...s, status, lastStatusChange: status === 'reserved' ? Date.now() : undefined };
        })
      };
    }));
  };

  const createBooking = (customerName: string, customerEmail: string, customerPhone: string, paymentMethod: 'MoMo' | 'Card', provider?: string) => {
    if (!selectedShowtimeId || selectedSeats.length === 0) return null;

    const showtime = showtimes.find(s => s.id === selectedShowtimeId);
    if (!showtime) return null;

    const movie = MOVIES_PLACEHOLDER.find(m => m.id === showtime.movieId);

    const totalPrice = showtime.seats
      .filter(s => selectedSeats.includes(s.id))
      .reduce((sum, s) => sum + s.price, 0);

    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      showtimeId: selectedShowtimeId,
      movieId: showtime.movieId,
      movieTitle: movie?.title || 'Unknown Movie',
      date: showtime.date,
      time: showtime.time,
      hall: showtime.hall,
      seats: [...selectedSeats],
      customerName,
      customerEmail,
      customerPhone,
      paymentMethod,
      provider,
      totalPrice,
      timestamp: Date.now()
    };

    // Mark seats as occupied
    setShowtimes(prev => prev.map(st => {
      if (st.id !== selectedShowtimeId) return st;
      return {
        ...st,
        seats: st.seats.map(s => {
          if (selectedSeats.includes(s.id)) {
            return { ...s, status: 'occupied', lastStatusChange: undefined };
          }
          return s;
        })
      };
    }));

    setBookings(prev => [...prev, newBooking]);
    setSelectedSeats([]);
    return newBooking;
  };

  const adminSetSeatStatus = (showtimeId: string, seatId: string, status: SeatStatus) => {
    updateSeatStatus(showtimeId, seatId, status);
  };

  return {
    showtimes,
    selectedShowtimeId,
    selectedSeats,
    bookings,
    selectShowtime,
    toggleSeatSelection,
    createBooking,
    adminSetSeatStatus
  };
}

// Temporary internal reference for booking creation
const MOVIES_PLACEHOLDER = [
  { id: '1', title: 'Inception' },
  { id: '2', title: 'The Dark Knight' },
  { id: '3', title: 'Interstellar' }
];
