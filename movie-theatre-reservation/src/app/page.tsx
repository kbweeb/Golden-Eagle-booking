'use client';

import React, { useState } from 'react';
import { useReservation } from '../hooks/useReservation';
import { MOVIES } from '../lib/mockData';
import MovieSelector from '../components/MovieSelector';
import SeatingMap from '../components/SeatingMap';
import Checkout from '../components/Checkout';
import AdminDashboard from '../components/AdminDashboard';
import { LayoutGrid, User, ShieldCheck, Ticket } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Home() {
  const {
    showtimes,
    selectedShowtimeId,
    selectedSeats,
    bookings,
    selectShowtime,
    toggleSeatSelection,
    createBooking,
    adminSetSeatStatus
  } = useReservation();

  const [view, setView] = useState<'customer' | 'admin'>('customer');
  const [step, setStep] = useState<'selection' | 'checkout'>('selection');

  const currentShowtime = showtimes.find(s => s.id === selectedShowtimeId);
  const selectedSeatsData = currentShowtime?.seats.filter(s => selectedSeats.includes(s.id)) || [];

  const handleCheckout = () => {
    if (selectedSeats.length > 0) {
      setStep('checkout');
    }
  };

  return (
    <main className="min-h-screen bg-[#0E0E10] text-slate-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0E0E10]/90 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#D4AF37] rounded-xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/20">
              <Ticket className="text-black" size={24} strokeWidth={3} />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-black italic tracking-tighter text-white leading-none">GOLDEN EAGLE</h1>
              <p className="text-[9px] font-black tracking-[0.3em] text-[#D4AF37] uppercase">Cinemas • Kumasi</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Home</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Coming Soon</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Concessions</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors text-[#D4AF37]">Book Now</a>
          </div>

          <div className="flex gap-2 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setView('customer')}
              className={cn(
                "flex items-center gap-2 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                view === 'customer' ? "bg-[#D4AF37] text-black shadow-lg" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <User size={14} /> Customer
            </button>
            <button
              onClick={() => setView('admin')}
              className={cn(
                "flex items-center gap-2 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                view === 'admin' ? "bg-[#D4AF37] text-black shadow-lg" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <ShieldCheck size={14} /> Staff
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-12 px-6">
        {view === 'admin' ? (
          <AdminDashboard 
            showtimes={showtimes} 
            bookings={bookings} 
            onUpdateSeat={adminSetSeatStatus} 
          />
        ) : (
          <div className="space-y-16">
            {step === 'selection' ? (
              <>
                <MovieSelector 
                  movies={MOVIES} 
                  showtimes={showtimes} 
                  selectedShowtimeId={selectedShowtimeId} 
                  onSelectShowtime={selectShowtime} 
                />

                {selectedShowtimeId && (
                  <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <div className="flex flex-col items-center gap-3 text-center">
                      <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">Choose Seats</h2>
                      <div className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                        <span>Hall {currentShowtime?.hall.split(' ').pop()}</span>
                        <span className="text-[#D4AF37]">•</span>
                        <span>{selectedSeats.length} Selected</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                      <div className="lg:col-span-3 bg-[#16161A] rounded-[2.5rem] p-10 shadow-2xl border border-slate-800/50">
                        <SeatingMap 
                          seats={currentShowtime?.seats || []} 
                          selectedSeats={selectedSeats} 
                          onSeatClick={toggleSeatSelection} 
                        />
                      </div>

                      <div className="flex flex-col gap-8">
                        <div className="bg-[#16161A] rounded-[2rem] p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full -mr-8 -mt-8 blur-2xl" />
                          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-6">Booking Details</h3>
                          
                          {selectedSeats.length > 0 ? (
                            <div className="space-y-8">
                              <div className="flex flex-wrap gap-2.5">
                                {selectedSeats.map(id => (
                                  <span key={id} className="px-4 py-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-xl text-[10px] font-black border border-[#D4AF37]/20 uppercase">
                                    {id}
                                  </span>
                                ))}
                              </div>
                              
                              <div className="flex flex-col gap-6 pt-6 border-t border-slate-800">
                                <div>
                                  <p className="text-[9px] text-slate-600 uppercase font-black tracking-widest mb-1">Total Amount</p>
                                  <p className="text-4xl font-black text-white italic tracking-tighter">GHS {selectedSeatsData.reduce((sum, s) => sum + s.price, 0).toFixed(2)}</p>
                                </div>
                                <button 
                                  onClick={handleCheckout}
                                  className="w-full bg-[#D4AF37] text-black py-5 rounded-[1.25rem] font-black uppercase italic tracking-tighter text-sm hover:bg-[#FFD700] transition-all shadow-xl shadow-[#D4AF37]/10 active:scale-95"
                                >
                                  Continue to Checkout
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-slate-700 gap-4 text-center">
                              <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-800 flex items-center justify-center">
                                <LayoutGrid size={24} />
                              </div>
                              <p className="text-[10px] font-black uppercase tracking-widest italic">Please select your preferred seats to continue</p>
                            </div>
                          )}
                        </div>
                        
                        <div className="p-8 rounded-[2rem] bg-[#0E0E10] border border-slate-800 flex flex-col gap-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-[#D4AF37]">
                            <Ticket size={20} />
                          </div>
                          <div>
                            <p className="text-[10px] uppercase font-black tracking-widest text-white mb-2">Digital Pass System</p>
                            <p className="text-xs text-slate-500 font-medium leading-relaxed">Your tickets will be issued digitally with a scannable QR code for instant entry at Kumasi City Mall.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <Checkout 
                selectedSeats={selectedSeatsData} 
                onConfirm={createBooking} 
                onCancel={() => setStep('selection')} 
              />
            )}
          </div>
        )}
      </div>
    </main>
  );
}
