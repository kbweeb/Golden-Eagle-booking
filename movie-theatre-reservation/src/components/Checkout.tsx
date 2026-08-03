'use client';

import React, { useState } from 'react';
import { Booking, Seat } from '../types';
import { CreditCard, Mail, User, CheckCircle, Smartphone, Phone, MessageSquare, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface CheckoutProps {
  selectedSeats: Seat[];
  onConfirm: (name: string, email: string, phone: string, method: 'MoMo' | 'Card', provider?: string) => Booking | null;
  onCancel: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ selectedSeats, onConfirm, onCancel }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [method, setMethod] = useState<'MoMo' | 'Card'>('MoMo');
  const [provider, setProvider] = useState('MTN');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [booking, setBooking] = useState<Booking | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const total = subtotal; // No extra tax for this mock

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate USSD/Payment delay
    setTimeout(() => {
      const result = onConfirm(name, email, phone, method, method === 'MoMo' ? provider : undefined);
      setIsProcessing(false);
      if (result) {
        setBooking(result);
      }
    }, 2000);
  };

  if (booking) {
    return (
      <div className="max-w-md mx-auto p-8 bg-[#16161A] rounded-3xl shadow-2xl border border-[#D4AF37]/20 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#D4AF37]/30">
            <CheckCircle size={40} strokeWidth={3} />
          </div>
          <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">Booking Success!</h2>
          <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-2">Enjoy the show at Golden Eagle</p>
        </div>

        <div className="bg-[#0E0E10] rounded-2xl p-6 border border-slate-800 relative overflow-hidden mb-6">
          <div className="absolute top-0 right-0 p-2 bg-[#D4AF37] text-black text-[10px] font-black uppercase tracking-widest rotate-45 translate-x-6 -translate-y-2 w-32 text-center">
            CONFIRMED
          </div>
          
          <div className="mb-6">
            <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.2em] mb-1">Golden Eagle Cinemas</p>
            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter leading-tight">
              {booking.movieTitle}
            </h3>
            <div className="flex gap-4 mt-2 text-xs font-bold text-slate-400">
              <span>{booking.date}</span>
              <span className="text-[#D4AF37]">@</span>
              <span>{booking.time}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8 py-6 border-y border-slate-800/50">
            <div>
              <p className="text-[9px] uppercase text-slate-500 font-black tracking-widest mb-1">Seats</p>
              <p className="font-black text-[#D4AF37] text-lg uppercase italic tracking-tighter">{booking.seats.join(', ')}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase text-slate-500 font-black tracking-widest mb-1">Hall</p>
              <p className="font-black text-white text-lg uppercase italic tracking-tighter">{booking.hall}</p>
            </div>
          </div>

          <div className="flex justify-center p-6 bg-white rounded-xl mb-6 shadow-inner">
            <div className="relative">
               {/* Mock QR Code Pattern */}
               <div className="grid grid-cols-6 gap-1 p-1 bg-black">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className={`w-4 h-4 ${Math.random() > 0.4 ? 'bg-white' : 'bg-transparent'}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="text-center space-y-3">
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Ticket ID: #{booking.id}</p>
            <button className="flex items-center gap-2 mx-auto text-[#D4AF37] font-black text-[10px] uppercase tracking-widest hover:text-[#FFD700] transition-colors">
              <MessageSquare size={14} /> Send to WhatsApp
            </button>
          </div>
        </div>

        <button 
          onClick={onCancel}
          className="w-full py-4 bg-slate-800 text-white rounded-2xl font-black uppercase italic tracking-tighter text-sm hover:bg-slate-700 transition-all active:scale-[0.98]"
        >
          Back to Movies
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 p-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Order Summary */}
      <div className="lg:col-span-2 flex flex-col gap-8">
        <h2 className="text-3xl font-black italic tracking-tighter uppercase text-[#D4AF37]">Your Order</h2>
        <div className="bg-[#16161A] rounded-3xl p-8 border border-slate-800 shadow-xl">
          <div className="flex flex-col gap-6">
            {selectedSeats.map(seat => (
              <div key={seat.id} className="flex justify-between items-center group">
                <div>
                  <p className="font-black text-white uppercase italic tracking-tighter text-lg">Row {seat.row} <span className="text-[#D4AF37] mx-1">•</span> Seat {seat.number}</p>
                  <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">{seat.tier} TIER</p>
                </div>
                <p className="font-black text-white italic tracking-tighter text-lg">GHS {seat.price.toFixed(2)}</p>
              </div>
            ))}
            
            <div className="h-px bg-slate-800 my-4" />
            
            <div className="flex justify-between text-2xl font-black italic uppercase tracking-tighter text-[#D4AF37]">
              <span>Total</span>
              <span>GHS {total.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <div className="p-6 rounded-2xl bg-[#D4AF37]/5 border border-[#D4AF37]/10 flex items-start gap-4">
          <Smartphone className="text-[#D4AF37] shrink-0" size={20} />
          <div>
             <p className="text-[10px] text-[#D4AF37] font-black uppercase tracking-[0.1em] mb-1">Real-time Seat Lock Active</p>
             <p className="text-xs text-slate-400 font-medium">Your seats are temporarily locked for 5 minutes. Complete payment to secure your booking.</p>
          </div>
        </div>
      </div>

      {/* Payment Form */}
      <form onSubmit={handleSubmit} className="lg:col-span-3 flex flex-col gap-10">
        <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">Checkout</h2>
        
        <div className="flex flex-col gap-8">
          {/* Customer Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                <input 
                  required
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#16161A] border border-slate-800 text-white focus:border-[#D4AF37] outline-none transition-all placeholder:text-slate-700 font-bold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                <input 
                  required
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#16161A] border border-slate-800 text-white focus:border-[#D4AF37] outline-none transition-all placeholder:text-slate-700 font-bold"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-4">
             <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Payment Method</label>
             <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setMethod('MoMo')}
                  className={cn(
                    "p-5 rounded-2xl border flex flex-col items-center gap-3 transition-all",
                    method === 'MoMo' ? "border-[#D4AF37] bg-[#D4AF37]/5 text-[#D4AF37]" : "border-slate-800 bg-[#16161A] text-slate-500 hover:border-slate-700"
                  )}
                >
                  <Smartphone size={24} />
                  <span className="font-black text-[10px] uppercase tracking-widest">Mobile Money</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMethod('Card')}
                  className={cn(
                    "p-5 rounded-2xl border flex flex-col items-center gap-3 transition-all",
                    method === 'Card' ? "border-[#D4AF37] bg-[#D4AF37]/5 text-[#D4AF37]" : "border-slate-800 bg-[#16161A] text-slate-500 hover:border-slate-700"
                  )}
                >
                  <CreditCard size={24} />
                  <span className="font-black text-[10px] uppercase tracking-widest">Card / Bank</span>
                </button>
             </div>
          </div>

          {method === 'MoMo' ? (
            <div className="space-y-6 p-8 rounded-3xl bg-[#16161A] border border-slate-800 animate-in fade-in slide-in-from-top-4">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Select Provider</label>
                <div className="flex gap-4">
                  {['MTN', 'Telecel', 'AT'].map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setProvider(p)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all",
                        provider === p ? "bg-[#D4AF37] border-transparent text-black" : "bg-[#0E0E10] border-slate-800 text-slate-500 hover:border-slate-700"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Phone Number (MoMo)</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                  <input 
                    required
                    type="tel"
                    placeholder="024 123 4567"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#0E0E10] border border-slate-800 text-white focus:border-[#D4AF37] outline-none transition-all placeholder:text-slate-700 font-bold"
                  />
                </div>
                <p className="text-[9px] text-slate-600 font-bold uppercase italic tracking-wider mt-1">A USSD prompt will be sent to this number</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6 p-8 rounded-3xl bg-[#16161A] border border-slate-800 animate-in fade-in slide-in-from-top-4">
              <div className="relative">
                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                <input 
                  required
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').substr(0, 16))}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#0E0E10] border border-slate-800 text-white focus:border-[#D4AF37] outline-none transition-all font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  required
                  type="text"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={e => setExpiry(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl bg-[#0E0E10] border border-slate-800 text-white focus:border-[#D4AF37] outline-none transition-all font-bold"
                />
                <input 
                  required
                  type="text"
                  placeholder="CVV"
                  value={cvv}
                  onChange={e => setCvv(e.target.value.replace(/\D/g, '').substr(0, 3))}
                  className="w-full px-6 py-4 rounded-2xl bg-[#0E0E10] border border-slate-800 text-white focus:border-[#D4AF37] outline-none transition-all font-bold"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-6 items-center">
          <button 
            type="button"
            onClick={onCancel}
            className="flex-1 py-5 rounded-2xl font-black uppercase italic tracking-tighter text-slate-500 border border-slate-800 hover:bg-[#16161A] hover:text-white transition-all"
          >
            Cancel
          </button>
          <button 
            type="submit"
            disabled={isProcessing}
            className="flex-[2] py-5 rounded-2xl font-black uppercase italic tracking-tighter bg-[#D4AF37] text-black hover:bg-[#FFD700] transition-all shadow-xl shadow-[#D4AF37]/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-wait relative overflow-hidden group"
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Pay GHS {total.toFixed(2)}
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
