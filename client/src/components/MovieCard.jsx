import React from 'react';
import { Link } from 'wouter';
import { Star, Clock } from 'lucide-react';

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movie/${movie.id}`}>
      <a className="group relative flex flex-col overflow-hidden rounded-xl bg-card border border-border/50 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
        <div className="relative aspect-[2/3] w-full overflow-hidden">
          <img
            src={movie.image}
            alt={movie.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-yellow-500 backdrop-blur-md">
            <Star className="h-3 w-3 fill-yellow-500" />
            <span>{movie.rating}</span>
          </div>
        </div>
        
        <div className="flex flex-1 flex-col p-4">
          <h3 className="line-clamp-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {movie.title}
          </h3>
          <div className="mt-2 mb-4 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="rounded-full border border-border px-2 py-0.5">{movie.genre}</span>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{movie.duration}</span>
            </div>
          </div>
          
          <div className="mt-auto">
             <button className="w-full rounded-lg bg-primary/10 py-2 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              Book Ticket
            </button>
          </div>
        </div>
      </a>
    </Link>
  );
}
