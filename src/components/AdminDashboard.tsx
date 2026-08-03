'use client';

import React, { useState } from 'react';
import { Showtime, Booking, SeatStatus } from '../types';
import { cn } from '../lib/utils';
import { Search, CheckCircle, AlertTriangle, Hammer, Users } from 'lucide-react';

interface AdminDashboardProps {
  showtimes: Showtime[];
  bookings: Booking[];
  onUpdateSeat: (showtimeId: string, seatId: string, status: SeatStatus) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ showtimes, bookings, onUpdateSeat }) => {
  const [selectedST, setSelectedST] = useState<string>(showtimes[0]?.id || '');
  const [searchId, setSearchId] = useState('');
  const [verificationResult, setVerificationResult] = useState<Booking | null>(null);

  const currentST = showtimes.find(s => s.id === selectedST);
  const occupancy = currentST 
    ? (currentST.seats.filter(s => s.status === 'occupied').length / currentST.seats.length * 100).toFixed(1)
    : 0;

  const handleVerify = () => {
    const cleaned = searchId.replace('#', '').toUpperCase();
    const found = bookings.find(b => b.id === cleaned);
    setVerificationResult(found || null);
    if (!found) alert('Booking ID not found!');
  };

  return (
    <div className="p-8 flex flex-col gap-10 max-w-6xl mx-auto bg-[#16161A] rounded-[2.5rem] border border-slate-800 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-4xl font-black italic tracking-tighter uppercase text-[#D4AF37]">Staff Control</h2>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Golden Eagle Cinemas • Admin Panel</p>
        </div>
        <div className="flex bg-[#0E0E10] p-1.5 rounded-2xl border border-slate-800">
          <select 
            value={selectedST}
            onChange={(e) => setSelectedST(e.target.value)}
            className="bg-transparent px-6 py-3 font-black uppercase text-[10px] tracking-widest text-[#D4AF37] outline-none cursor-pointer"
          >
            {showtimes.map(st => (
              <option key={st.id} value={st.id} className="bg-[#0E0E10]">{st.date} • {st.time} ({st.hall})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Occupancy Card */}
        <div className="bg-[#0E0E10] p-8 rounded-3xl border border-slate-800 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full -mr-16 -mt-16 blur-3xl transition-all group-hover:bg-[#D4AF37]/10" />
          <div className="flex items-center gap-5 mb-6">
            <div className="p-4 bg-[#D4AF37]/10 text-[#D4AF37] rounded-2xl border border-[#D4AF37]/20">
              <Users size={28} strokeWidth={3} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Live Occupancy</p>
              <p className="text-3xl font-black italic tracking-tighter text-white">{occupancy}%</p>
            </div>
          </div>
          <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
            <div className="bg-[#D4AF37] h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(212,175,55,0.4)]" style={{ width: `${occupancy}%` }} />
          </div>
        </div>

        {/* Verification Card */}
        <div className="md:col-span-2 bg-[#D4AF37] text-black p-8 rounded-3xl shadow-xl flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Search size={120} strokeWidth={3} />
          </div>
          <h3 className="font-black flex items-center gap-3 uppercase italic tracking-tighter text-xl">
            <Search size={24} strokeWidth={3} /> Ticket Verification
          </h3>
          <div className="flex gap-3 relative z-10">
            <input 
              type="text"
              placeholder="Enter Booking ID (e.g. AX72B)"
              value={searchId}
              onChange={e => setSearchId(e.target.value)}
              className="flex-1 bg-black/10 border-2 border-black/20 rounded-2xl px-6 py-4 outline-none focus:border-black/40 font-black uppercase italic tracking-tighter text-lg placeholder:text-black/30"
            />
            <button 
              onClick={handleVerify}
              className="bg-black text-[#D4AF37] px-8 rounded-2xl font-black uppercase italic tracking-tighter hover:bg-black/90 transition-all active:scale-[0.98]"
            >
              Verify
            </button>
          </div>
          
          {verificationResult && (
            <div className="p-5 bg-black/10 border-2 border-black/20 rounded-2xl flex items-center justify-between animate-in slide-in-from-top-4 duration-500 relative z-10">
              <div className="flex items-center gap-4">
                <CheckCircle className="text-black" size={32} strokeWidth={3} />
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest leading-none mb-1">Identity Verified</p>
                  <p className="font-black text-xl uppercase italic tracking-tighter leading-none">{verificationResult.customerName} <span className="text-black/50 mx-2">•</span> {verificationResult.seats.join(', ')}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Maintenance Controls */}
      <div className="bg-[#0E0E10] rounded-3xl border border-slate-800 overflow-hidden">
        <div className="p-8 border-b border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <h3 className="font-black flex items-center gap-3 uppercase italic tracking-tighter text-xl text-white">
            <Hammer size={24} strokeWidth={3} className="text-[#D4AF37]" /> Seating Management
          </h3>
          <div className="flex gap-6 text-[9px] font-black text-slate-500 uppercase tracking-widest">
            <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-red-600 rounded-full shadow-[0_0_8px_rgba(220,38,38,0.3)]" /> Booked</span>
            <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-slate-800 rounded-full border border-orange-500/50" /> Out of Order</span>
            <span className="flex items-center gap-2"><div className="w-2.5 h-2.5 bg-slate-700 rounded-full" /> Available</span>
          </div>
        </div>
        
        <div className="p-8 overflow-auto">
          {currentST && (
            <div className="flex flex-col gap-3 min-w-[700px] items-center">
              {Array.from(new Set(currentST.seats.map(s => s.row))).sort().map(row => (
                <div key={row} className="flex items-center gap-4">
                  <span className="w-8 font-black text-slate-700 text-xs text-center">{row}</span>
                  <div className="flex gap-2">
                    {currentST.seats.filter(s => s.row === row).sort((a,b) => a.number - b.number).map(seat => (
                      <button
                        key={seat.id}
                        onClick={() => {
                          const newStatus = seat.status === 'out-of-order' ? 'available' : 'out-of-order';
                          if (seat.status !== 'occupied') {
                            onUpdateSeat(selectedST, seat.id, newStatus);
                          }
                        }}
                        className={cn(
                          "w-8 h-9 rounded-t-xl text-[9px] font-black transition-all border shadow-sm",
                          seat.status === 'occupied' ? "bg-red-600 text-white border-transparent cursor-not-allowed" :
                          seat.status === 'out-of-order' ? "bg-slate-900 text-orange-500 border-orange-500/30" :
                          "bg-slate-800 text-slate-500 border-slate-700 hover:border-slate-500"
                        )}
                      >
                        {seat.number}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="bg-[#16161A] p-6 flex items-center gap-4 border-t border-slate-800">
          <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500">
             <AlertTriangle size={20} strokeWidth={3} />
          </div>
          <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.1em]">
            Safety Protocol: Toggle <strong className="text-orange-500">Out of Order</strong> for broken seats. Occupied seats are locked by system.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
