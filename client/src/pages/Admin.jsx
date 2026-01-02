import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useMovieContext } from '../context/MovieContext';
import { useForm } from 'react-hook-form';
import { Plus, Trash2, Calendar } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { isAdmin, movies, addMovie, bookings } = useMovieContext();
  const { toast } = useToast();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  
  // Simple protection
  if (!isAdmin) {
      setTimeout(() => setLocation('/'), 0);
      return null;
  }

  const onSubmit = (data) => {
    addMovie({
        title: data.title,
        genre: data.genre,
        duration: data.duration,
        rating: parseFloat(data.rating),
        description: data.description,
        price: parseFloat(data.price),
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop" // Placeholder for demo
    });
    toast({
        title: "Movie Added",
        description: `${data.title} has been added to the catalog.`
    });
    reset();
  };

  return (
    <div className="container mx-auto min-h-screen px-4 pb-20 pt-10">
        <h1 className="mb-8 text-3xl font-bold">Admin Dashboard</h1>

        <div className="grid gap-8 lg:grid-cols-2">
            {/* Add Movie Form */}
            <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
                    <Plus className="h-5 w-5 text-primary" /> Add New Movie
                </h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Title</label>
                            <input 
                                {...register("title", { required: true })}
                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="e.g. The Matrix"
                            />
                            {errors.title && <span className="text-xs text-destructive">Required</span>}
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Genre</label>
                            <input 
                                {...register("genre", { required: true })}
                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="e.g. Sci-Fi"
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                         <div className="space-y-2">
                            <label className="text-sm font-medium">Duration</label>
                            <input 
                                {...register("duration", { required: true })}
                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                placeholder="2h 15m"
                            />
                        </div>
                         <div className="space-y-2">
                            <label className="text-sm font-medium">Rating (0-5)</label>
                            <input 
                                type="number"
                                step="0.1"
                                max="5"
                                {...register("rating", { required: true })}
                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                placeholder="4.5"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Price ($)</label>
                            <input 
                                type="number"
                                {...register("price", { required: true })}
                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                placeholder="15"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <textarea 
                            {...register("description", { required: true })}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[100px]"
                            placeholder="Movie synopsis..."
                        />
                    </div>

                    <button type="submit" className="w-full rounded-md bg-primary py-2 font-medium text-primary-foreground hover:bg-primary/90">
                        Add Movie
                    </button>
                </form>
            </div>

            {/* Recent Bookings & Stats */}
            <div className="space-y-8">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border bg-card p-6">
                        <div className="text-sm text-muted-foreground">Total Movies</div>
                        <div className="mt-2 text-3xl font-bold">{movies.length}</div>
                    </div>
                    <div className="rounded-xl border border-border bg-card p-6">
                        <div className="text-sm text-muted-foreground">Total Bookings</div>
                        <div className="mt-2 text-3xl font-bold">{bookings.length}</div>
                    </div>
                 </div>

                 <div className="rounded-xl border border-border bg-card p-6">
                    <h2 className="mb-4 text-xl font-semibold">Recent Bookings</h2>
                    {bookings.length === 0 ? (
                        <div className="flex h-32 items-center justify-center text-muted-foreground">
                            No bookings yet
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {bookings.slice().reverse().slice(0, 5).map((booking) => (
                                <div key={booking.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                                    <div>
                                        <div className="font-medium">{booking.movieTitle}</div>
                                        <div className="text-xs text-muted-foreground flex items-center gap-2">
                                            <Calendar className="h-3 w-3" />
                                            {booking.date} • {booking.time}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-primary">${booking.total}</div>
                                        <div className="text-xs text-muted-foreground">{booking.seats.length} seats</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                 </div>
            </div>
        </div>
    </div>
  );
}
