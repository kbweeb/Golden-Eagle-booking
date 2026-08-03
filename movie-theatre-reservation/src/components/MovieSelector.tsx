'use client';

import React from 'react';
import { Movie, Showtime } from '../types';
import { cn } from '../lib/utils';
import { Calendar, Clock } from 'lucide-react';

interface MovieSelectorProps {
  movies: Movie[];
  showtimes: Showtime[];
  selectedShowtimeId: string | null;
  onSelectShowtime: (id: string) => void;
}

const MovieSelector: React.FC<MovieSelectorProps> = ({
  movies,
  showtimes,
  selectedShowtimeId,
  onSelectShowtime
}) => {
  const selectedShowtime = showtimes.find(s => s.id === selectedShowtimeId);
  const selectedMovie = movies.find(m => m.id === selectedShowtime?.movieId);

  return (
    <div className="flex flex-col gap-10 p-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-4xl font-black italic tracking-tighter uppercase text-[#D4AF37]">Now Showing</h2>
        <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Golden Eagle Cinemas • Kumasi City Mall</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {movies.map(movie => (
          <div 
            key={movie.id}
            className={cn(
              "relative group rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500",
              selectedMovie?.id === movie.id ? "border-[#D4AF37] ring-1 ring-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.15)]" : "border-slate-800 hover:border-[#D4AF37]/50"
            )}
          >
            <div className="aspect-[2/3] relative">
              <img 
                src={movie.image} 
                alt={movie.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-transparent to-transparent" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center p-6 text-center">
                <p className="text-white text-sm font-medium leading-relaxed">{movie.description}</p>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                 <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-widest mb-1">{movie.genre}</p>
                 <h3 className="font-black text-2xl leading-tight text-white uppercase italic tracking-tighter">{movie.title}</h3>
              </div>
            </div>
            
            <div className="p-5 bg-[#16161A]">
              <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-500">
                <span className="px-2 py-0.5 rounded border border-slate-700 text-[#D4AF37]">
                  {movie.rating}
                </span>
                <span>{movie.duration}</span>
              </div>

              {/* Showtimes for this movie */}
              <div className="mt-6">
                 <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] mb-3">Select Showtime</p>
                 <div className="flex flex-wrap gap-2">
                    {showtimes
                      .filter(s => s.movieId === movie.id)
                      .map(showtime => (
                        <button
                          key={showtime.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectShowtime(showtime.id);
                          }}
                          className={cn(
                            "px-4 py-2 rounded-lg text-xs font-black transition-all",
                            selectedShowtimeId === showtime.id
                              ? "bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/20"
                              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                          )}
                        >
                          {showtime.time}
                        </button>
                      ))}
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {selectedShowtime && (
        <div className="mt-4 p-6 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center gap-6 animate-in fade-in zoom-in duration-500">
          <div className="w-12 h-12 rounded-xl bg-[#D4AF37] flex items-center justify-center text-black">
            <Calendar size={24} strokeWidth={3} />
          </div>
          <div>
            <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest">Experience The Best at Hall {selectedShowtime.hall.split(' ').pop()}</p>
            <p className="text-2xl font-black text-white italic tracking-tighter uppercase">
              {selectedMovie?.title} <span className="text-[#D4AF37] mx-2">•</span> {selectedShowtime.date} <span className="text-[#D4AF37] mx-2">@</span> {selectedShowtime.time}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieSelector;
