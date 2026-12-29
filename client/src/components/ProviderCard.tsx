import { Star, MapPin, Clock } from "lucide-react";
import { Link } from "wouter";
import type { Provider } from "@shared/schema";
import { motion } from "framer-motion";

interface ProviderCardProps {
  provider: Provider;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <Link href={`/providers/${provider.id}`} className="block h-full">
      <motion.div 
        whileHover={{ y: -5 }}
        className="h-full bg-card rounded-2xl border border-border/60 p-5 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 cursor-pointer flex flex-col group"
      >
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="relative">
              <img 
                src={provider.imageUrl} 
                alt={provider.name}
                className="w-16 h-16 rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm">
                <div className="bg-green-500 w-3 h-3 rounded-full ring-2 ring-white"></div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                {provider.name}
              </h3>
              <p className="text-sm font-medium text-muted-foreground capitalize flex items-center gap-1">
                {provider.role}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-bold text-foreground">{provider.rating.toFixed(1)}</span>
                <span className="text-xs text-muted-foreground">({provider.reviewCount})</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <span className="block text-lg font-bold text-primary">${provider.hourlyRate}</span>
            <span className="text-xs text-muted-foreground">/hr</span>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary/70" />
            <span>{provider.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-primary/70" />
            <span>{provider.age} years old • {provider.gender}</span>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border/50 flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {provider.bio}
          </p>
        </div>

        <div className="mt-4">
          <button className="w-full py-2.5 rounded-xl bg-primary/5 text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-colors">
            View Profile
          </button>
        </div>
      </motion.div>
    </Link>
  );
}
