import React from 'react';
import { useRoute, Link } from 'wouter';
import { useMovieContext } from '../context/MovieContext';
import { Star, Calendar, Clock, MapPin, ChevronLeft } from 'lucide-react';

export default function MovieDetail() {
  const [, params] = useRoute('/movie/:id');
  const { getMovie } = useMovieContext();
  const movie = getMovie(params.id);

  if (!movie) return <div className="flex h-screen items-center justify-center">Movie not found</div>;

  return (
    <div className="min-h-screen bg-background">
      {/* Backdrop */}
      <div className="relative h-[50vh] w-full">
        <img
          src={movie.image}
          alt={movie.title}
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        
        <Link href="/">
          <a className="absolute top-8 left-4 md:left-8 z-10 flex items-center gap-2 rounded-full bg-background/50 px-4 py-2 text-sm font-medium backdrop-blur-md hover:bg-background/80 transition-colors">
            <ChevronLeft className="h-4 w-4" />
            Back to Home
          </a>
        </Link>
      </div>

      <div className="container mx-auto -mt-32 relative z-10 px-4 pb-20">
        <div className="flex flex-col gap-8 md:flex-row">
          {/* Poster Card */}
          <div className="w-full shrink-0 md:w-80">
            <div className="aspect-[2/3] overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
              <img src={movie.image} alt={movie.title} className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-1 flex-col pt-4 md:pt-32">
            <div className="flex items-center gap-2 text-yellow-500 mb-2">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-xl font-bold">{movie.rating}</span>
              <span className="text-muted-foreground text-sm">/ 5.0</span>
            </div>

            <h1 className="text-4xl font-bold md:text-6xl">{movie.title}</h1>
            
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="rounded-full border border-border px-3 py-1">{movie.genre}</span>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {movie.duration}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                2024 Release
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {movie.description}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Link href={`/booking/${movie.id}`}>
                <a className="rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-105 active:scale-95">
                  Book Tickets - ${movie.price}
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
