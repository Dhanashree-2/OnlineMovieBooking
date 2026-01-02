import React from 'react';
import { Link, useLocation } from 'wouter';
import { Film, User, ShieldCheck } from 'lucide-react';
import { useMovieContext } from '../context/MovieContext';

export default function Navbar() {
  const [location] = useLocation();
  const { isAdmin, toggleAdmin } = useMovieContext();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/">
          <a className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground transition-opacity hover:opacity-90">
            <Film className="h-6 w-6 text-primary" />
            <span>CineStream</span>
          </a>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/">
            <a className={`text-sm font-medium transition-colors hover:text-primary ${location === '/' ? 'text-foreground' : 'text-muted-foreground'}`}>
              Movies
            </a>
          </Link>
          
          {isAdmin && (
             <Link href="/admin">
              <a className={`text-sm font-medium transition-colors hover:text-primary ${location === '/admin' ? 'text-foreground' : 'text-muted-foreground'}`}>
                Dashboard
              </a>
            </Link>
          )}

          <button
            onClick={toggleAdmin}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              isAdmin 
                ? 'bg-primary/10 text-primary hover:bg-primary/20' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            }`}
          >
            {isAdmin ? <ShieldCheck className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
            {isAdmin ? 'Admin Mode' : 'User Mode'}
          </button>
        </div>
      </div>
    </nav>
  );
}
