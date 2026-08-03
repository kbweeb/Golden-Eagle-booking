'use client';

import React from 'react';
import { Seat, SeatStatus } from '../types';
import { cn } from '../lib/utils';

interface SeatingMapProps {
  seats: Seat[];
  selectedSeats: string[];
  onSeatClick: (seatId: string) => void;
}

const SeatingMap: React.FC<SeatingMapProps> = ({ seats, selectedSeats, onSeatClick }) => {
  // Group seats by row
  const rows = Array.from(new Set(seats.map(s => s.row))).sort();

  const getStatusColor = (status: SeatStatus, isSelected: boolean) => {
    if (isSelected) return 'bg-[#FFD700] text-black shadow-[0_0_15px_rgba(255,215,0,0.4)] scale-105';
    switch (status) {
      case 'available': return 'bg-slate-700 hover:bg-slate-600 text-slate-300';
      case 'occupied': return 'bg-red-600 cursor-not-allowed opacity-80 text-white';
      case 'reserved': return 'bg-orange-500 cursor-not-allowed opacity-80 animate-pulse text-white';
      case 'out-of-order': return 'bg-slate-900 cursor-not-allowed opacity-50 text-slate-600 border border-slate-800';
      default: return 'bg-slate-700';
    }
  };

  return (
    <div className="flex flex-col items-center gap-12 p-8 w-full overflow-auto bg-[#0E0E10] rounded-3xl">
      {/* Screen */}
      <div className="w-full max-w-2xl mx-auto relative">
        <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full shadow-[0_10px_30px_rgba(212,175,55,0.3)] mb-4" />
        <div className="absolute inset-0 bg-[#D4AF37]/10 blur-xl -z-10 h-8" />
        <p className="text-center text-[10px] text-[#D4AF37] uppercase tracking-[0.3em] font-black">THE SCREEN</p>
      </div>

      {/* Seats Grid */}
      <div className="flex flex-col gap-4">
        {rows.map(row => (
          <div key={row} className="flex items-center gap-6">
            <span className="w-6 text-center font-black text-slate-600 text-xs">{row}</span>
            <div className="flex gap-2.5">
              {seats.filter(s => s.row === row).sort((a, b) => a.number - b.number).map((seat, idx) => {
                const isSelected = selectedSeats.includes(seat.id);
                const isAisle = idx === 5; // Central aisle after 6 seats
                return (
                  <React.Fragment key={seat.id}>
                    <button
                      onClick={() => onSeatClick(seat.id)}
                      disabled={seat.status !== 'available' && !isSelected}
                      title={`${seat.row}${seat.number} - ${seat.tier} (GHS ${seat.price})`}
                      className={cn(
                        "w-7 h-8 md:w-9 md:h-10 rounded-t-xl transition-all duration-300 relative group flex items-center justify-center border border-white/5",
                        getStatusColor(seat.status, isSelected),
                        seat.tier === 'Executive' && !isSelected && seat.status === 'available' ? "border-[#D4AF37]/40 bg-[#D4AF37]/10" : ""
                      )}
                    >
                      <span className="text-[9px] md:text-[10px] font-bold opacity-40 group-hover:opacity-100">
                        {seat.number}
                      </span>
                      {seat.tier === 'Executive' && (
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#D4AF37] rounded-full" />
                      )}
                    </button>
                    {isAisle && <div className="w-8 md:w-12" />}
                  </React.Fragment>
                );
              })}
            </div>
            <span className="w-6 text-center font-black text-slate-600 text-xs">{row}</span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-8 mt-4 text-[10px] font-bold uppercase tracking-widest text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-t-sm bg-slate-700" />
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-t-sm bg-[#FFD700]" />
          <span className="text-[#FFD700]">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-t-sm bg-orange-500" />
          <span>Locked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-t-sm bg-red-600" />
          <span>Taken</span>
        </div>
        <div className="flex items-center gap-2 border-l border-slate-800 pl-8">
          <div className="w-3 h-3 rounded-t-sm border border-[#D4AF37] bg-[#D4AF37]/20" />
          <span className="text-[#D4AF37]">Executive (VIP)</span>
        </div>
      </div>
    </div>
  );
};

export default SeatingMap;
