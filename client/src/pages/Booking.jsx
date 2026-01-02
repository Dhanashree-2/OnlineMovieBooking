import React, { useState } from 'react';
import { useRoute, useLocation } from 'wouter';
import { useMovieContext } from '../context/MovieContext';
import { Calendar, Monitor, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const SEAT_ROWS = 8;
const SEAT_COLS = 10;
const SEAT_PRICE = 15;

export default function Booking() {
  const [, params] = useRoute('/booking/:id');
  const [, setLocation] = useLocation();
  const { getMovie, showtimes, theatres, addBooking } = useMovieContext();
  const { toast } = useToast();
  
  const movie = getMovie(params.id);

  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(showtimes[0]);
  const [selectedTheatre, setSelectedTheatre] = useState(theatres[0]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  if (!movie) return <div>Movie not found</div>;

  const toggleSeat = (row, col) => {
    const seatId = `${row}-${col}`;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= 8) {
        toast({
            title: "Max seats reached",
            description: "You can only select up to 8 seats per booking.",
            variant: "destructive"
        })
        return;
      }
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBooking = () => {
    addBooking({
      movieId: movie.id,
      movieTitle: movie.title,
      date: selectedDate.toDateString(),
      time: selectedTime,
      theatre: selectedTheatre,
      seats: selectedSeats,
      total: selectedSeats.length * movie.price
    });
    setStep(3);
  };

  if (step === 3) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-2xl animate-in zoom-in-95 duration-500">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 text-green-500">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-bold">Booking Confirmed!</h2>
          <p className="mt-2 text-muted-foreground">Your tickets for <span className="text-foreground font-semibold">{movie.title}</span> have been sent to your email.</p>
          
          <div className="my-8 space-y-3 rounded-lg bg-background p-4 text-left text-sm">
             <div className="flex justify-between">
                <span className="text-muted-foreground">Date</span>
                <span>{selectedDate.toDateString()}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-muted-foreground">Time</span>
                <span>{selectedTime}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-muted-foreground">Seats</span>
                <span>{selectedSeats.map(s => {
                    const [r, c] = s.split('-');
                    return `${String.fromCharCode(65 + parseInt(r))}${parseInt(c) + 1}`;
                }).join(', ')}</span>
             </div>
             <div className="border-t border-border pt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">${selectedSeats.length * movie.price}</span>
             </div>
          </div>

          <button 
            onClick={() => setLocation('/')}
            className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 pt-24">
      <div className="container mx-auto max-w-4xl px-4">
        <button 
          onClick={() => step === 1 ? setLocation(`/movie/${movie.id}`) : setStep(1)}
          className="mb-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>

        <div className="grid gap-8 lg:grid-cols-3">
            {/* Sidebar Summary */}
            <div className="lg:col-span-1 order-2 lg:order-1">
                <div className="rounded-xl border border-border bg-card p-6 sticky top-24">
                    <img src={movie.image} alt={movie.title} className="w-full rounded-lg mb-4 aspect-video object-cover" />
                    <h2 className="text-xl font-bold">{movie.title}</h2>
                    <p className="text-sm text-muted-foreground mt-1">{movie.genre} • {movie.duration}</p>
                    
                    <div className="mt-6 space-y-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Ticket Price</span>
                            <span>${movie.price}</span>
                        </div>
                         <div className="flex justify-between text-sm font-medium">
                            <span className="text-muted-foreground">Selected Seats</span>
                            <span>{selectedSeats.length}</span>
                        </div>
                        <div className="border-t border-border pt-4 flex justify-between text-xl font-bold">
                            <span>Total</span>
                            <span className="text-primary">${selectedSeats.length * movie.price}</span>
                        </div>
                    </div>

                    {step === 2 && (
                         <button 
                            onClick={handleBooking}
                            disabled={selectedSeats.length === 0}
                            className="mt-6 w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-50 hover:bg-primary/90"
                        >
                            Confirm Booking
                        </button>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 order-1 lg:order-2">
                {step === 1 ? (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                        <div>
                            <h3 className="mb-4 text-lg font-semibold flex items-center gap-2">
                                <Calendar className="h-5 w-5 text-primary"/> Select Date
                            </h3>
                            <div className="flex gap-4 overflow-x-auto pb-4">
                                {[0, 1, 2, 3, 4].map(day => {
                                    const date = new Date();
                                    date.setDate(date.getDate() + day);
                                    const isSelected = date.toDateString() === selectedDate.toDateString();
                                    
                                    return (
                                        <button
                                            key={day}
                                            onClick={() => setSelectedDate(date)}
                                            className={`flex min-w-[80px] flex-col items-center rounded-xl border p-4 transition-all ${
                                                isSelected 
                                                ? 'border-primary bg-primary/10 text-primary' 
                                                : 'border-border bg-card hover:border-primary/50'
                                            }`}
                                        >
                                            <span className="text-xs uppercase opacity-70">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                                            <span className="text-xl font-bold">{date.getDate()}</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        <div>
                             <h3 className="mb-4 text-lg font-semibold flex items-center gap-2">
                                <Monitor className="h-5 w-5 text-primary"/> Select Experience & Time
                            </h3>
                             <div className="space-y-6">
                                {theatres.map((theatre, idx) => (
                                    <div key={idx} className="rounded-xl border border-border bg-card/50 p-4">
                                        <h4 className="mb-3 text-sm font-medium text-muted-foreground">{theatre}</h4>
                                        <div className="flex flex-wrap gap-3">
                                            {showtimes.map(time => (
                                                <button
                                                    key={time}
                                                    onClick={() => {
                                                        setSelectedTime(time);
                                                        setSelectedTheatre(theatre);
                                                    }}
                                                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                                                        selectedTime === time && selectedTheatre === theatre
                                                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                                                        : 'bg-background hover:bg-accent hover:text-accent-foreground'
                                                    }`}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                             </div>
                        </div>
                        
                        <div className="pt-4">
                            <button 
                                onClick={() => setStep(2)}
                                className="w-full rounded-lg bg-foreground py-4 text-lg font-bold text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
                            >
                                Continue to Seats
                            </button>
                        </div>
                    </div>
                ) : (
                     <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                        <div className="mb-8 text-center">
                            <div className="mx-auto mb-8 h-2 w-3/4 rounded-b-full bg-primary/20 shadow-[0_20px_50px_-10px_rgba(var(--primary)_/_0.3)]"></div>
                            <span className="text-xs uppercase tracking-widest text-muted-foreground">Screen</span>
                        </div>

                        <div className="grid gap-y-3 gap-x-2 justify-center" style={{ gridTemplateColumns: `repeat(${SEAT_COLS}, minmax(0, 1fr))` }}>
                            {Array.from({ length: SEAT_ROWS }).map((_, row) => (
                                Array.from({ length: SEAT_COLS }).map((_, col) => {
                                    const seatId = `${row}-${col}`;
                                    const isSelected = selectedSeats.includes(seatId);
                                    // Randomly occupy some seats for realism
                                    const isOccupied = (row * col + row) % 7 === 0 || (row === 3 && col === 5); 

                                    return (
                                        <button
                                            key={`${row}-${col}`}
                                            disabled={isOccupied}
                                            onClick={() => toggleSeat(row, col)}
                                            className={`
                                                aspect-square rounded-t-md rounded-b-sm text-[10px] font-medium transition-all
                                                ${isOccupied 
                                                    ? 'cursor-not-allowed bg-muted text-transparent' 
                                                    : isSelected
                                                        ? 'bg-primary text-primary-foreground shadow-[0_0_15px_-3px_var(--color-primary)] scale-110 z-10'
                                                        : 'bg-card border border-border/50 hover:border-primary hover:bg-primary/20 text-muted-foreground'
                                                }
                                            `}
                                        >
                                           {!isOccupied && <span className="opacity-0 hover:opacity-100">{String.fromCharCode(65 + row)}{col + 1}</span>}
                                        </button>
                                    );
                                })
                            ))}
                        </div>

                        <div className="mt-12 flex justify-center gap-8 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <div className="h-4 w-4 rounded bg-card border border-border/50"></div>
                                <span>Available</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-4 w-4 rounded bg-primary"></div>
                                <span>Selected</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-4 w-4 rounded bg-muted"></div>
                                <span>Sold</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}
