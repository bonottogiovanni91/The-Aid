import { useRoute } from "wouter";
import { useProvider } from "@/hooks/use-providers";
import { Button } from "@/components/ui/button";
import { 
  Loader2, Star, MapPin, Clock, Shield, Award, 
  MessageSquare, CalendarDays
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { BookingModal } from "@/components/BookingModal";

function UserRound({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </svg>
  );
}

export default function ProviderDetail() {
  const [, params] = useRoute("/providers/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: provider, isLoading, error } = useProvider(id);
  const [bookingOpen, setBookingOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !provider) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Provider not found</h2>
          <p className="text-muted-foreground mt-2">The provider you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      
      {/* Header / Banner */}
      <div className="h-60 bg-gradient-to-r from-primary to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="bg-card rounded-3xl shadow-xl border border-border/50 overflow-hidden">
          <div className="flex flex-col md:flex-row p-8 gap-8">
            
            {/* Left Column - Image & Quick Stats */}
            <div className="flex-shrink-0 flex flex-col items-center md:items-start gap-4">
              <div className="relative">
                <img 
                  src={provider.imageUrl} 
                  alt={provider.name} 
                  className="w-40 h-40 rounded-3xl object-cover shadow-lg border-4 border-white"
                />
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-white shadow-sm flex items-center gap-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  Available
                </div>
              </div>

              <div className="text-center md:text-left w-full space-y-3 mt-2">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                  <span className="block text-2xl font-bold text-primary">${provider.hourlyRate}</span>
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Hourly Rate</span>
                </div>

                <Button
                  data-testid="button-book-now"
                  size="lg"
                  className="w-full rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all gap-2"
                  onClick={() => setBookingOpen(true)}
                >
                  <CalendarDays className="w-4 h-4" />
                  Book Now
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full rounded-xl gap-2"
                >
                  <MessageSquare className="w-4 h-4" /> Message
                </Button>
              </div>
            </div>

            {/* Right Column - Info */}
            <div className="flex-1 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                    {provider.name}
                  </h1>
                  <div className="flex items-center gap-2 mt-2 text-primary font-medium capitalize">
                    <Award className="w-5 h-5" />
                    Verified {provider.role}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-100">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-lg font-bold text-foreground">{provider.rating?.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">({provider.reviewCount})</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground border-b border-border/50 pb-6">
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                  <MapPin className="w-4 h-4 text-primary" />
                  {provider.location}
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                  <UserRound className="w-4 h-4 text-primary" />
                  {provider.age} Years Old
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full capitalize">
                  <UserRound className="w-4 h-4 text-primary" />
                  {provider.gender}
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                  <Shield className="w-4 h-4 text-primary" />
                  Background Checked
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold font-display">About {provider.name}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {provider.bio}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I am a dedicated professional with over 5 years of experience. I take pride in being reliable, punctual, and caring. Whether it's taking care of your children, assisting seniors, or making your home sparkle, I treat your family and home with the utmost respect.
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <h3 className="text-xl font-bold font-display">Services Offered</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Full-time', 'Part-time', 'Weekends', 'Evenings'].map(item => (
                    <div key={item} className="flex items-center gap-3 p-3 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-default">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="font-medium text-foreground">{item} Availability</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking modal */}
      {bookingOpen && (
        <BookingModal
          provider={provider}
          onClose={() => setBookingOpen(false)}
        />
      )}
    </div>
  );
}
