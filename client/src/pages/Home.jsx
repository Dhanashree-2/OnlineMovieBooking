import React from 'react';
import { useMovieContext } from '../context/MovieContext';
import MovieCard from '../components/MovieCard';
import { Play } from 'lucide-react';

export default function Home() {
  const { movies } = useMovieContext();
  const featuredMovie = movies[1]; // Dune Part Two usually looks good as hero

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={featuredMovie.image}
            alt="Hero Background"
            className="h-full w-full object-cover object-top opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto flex h-full flex-col justify-center px-4">
          <div className="max-w-2xl animate-in slide-in-from-bottom-10 fade-in duration-700">
            <span className="mb-4 inline-block rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
              Now Showing
            </span>
            <h1 className="mb-4 text-5xl font-bold leading-tight md:text-7xl">
              {featuredMovie.title}
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl line-clamp-3">
              {featuredMovie.description}
            </p>
            
            <div className="flex items-center gap-4">
              <a href={`/movie/${featuredMovie.id}`} className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-transform hover:scale-105 active:scale-95">
                <Play className="h-5 w-5 fill-current" />
                Watch Trailer
              </a>
              <a href={`/movie/${featuredMovie.id}`} className="rounded-lg border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-white/10">
                View Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Movie Grid */}
      <section className="container mx-auto -mt-20 relative z-20 px-4">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold">Trending Now</h2>
            <p className="mt-2 text-muted-foreground">Don't miss the latest blockbusters</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}
