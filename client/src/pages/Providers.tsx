import { useState } from "react";
import { useProviders, type ProviderFilters } from "@/hooks/use-providers";
import { ProviderCard } from "@/components/ProviderCard";
import { Loader2, Filter, X } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export default function Providers() {
  const [filters, setFilters] = useState<ProviderFilters>({
    role: undefined,
    minRating: 0,
    maxPrice: 100,
    gender: undefined,
  });

  const { data: providers, isLoading, error } = useProviders(filters);

  // Helper to update filters
  const updateFilter = (key: keyof ProviderFilters, value: any) => {
    setFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      // Clear undefined values to keep URL clean
      if (value === undefined || value === "") delete newFilters[key];
      return newFilters;
    });
  };

  const FilterPanel = () => (
    <div className="space-y-8">
      {/* Role Filter */}
      <div className="space-y-4">
        <h3 className="font-display font-bold text-lg">Service Type</h3>
        <div className="space-y-2">
          {['babysitter', 'caregiver', 'cleaner'].map((role) => (
            <div key={role} className="flex items-center space-x-2">
              <Checkbox 
                id={role} 
                checked={filters.role === role}
                onCheckedChange={(checked) => updateFilter('role', checked ? role : undefined)}
                className="border-primary/50 data-[state=checked]:bg-primary"
              />
              <Label htmlFor={role} className="capitalize text-base cursor-pointer">
                {role}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-border/50" />

      {/* Price Range */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-display font-bold text-lg">Max Hourly Rate</h3>
          <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
            ${filters.maxPrice}/hr
          </span>
        </div>
        <Slider
          defaultValue={[100]}
          max={150}
          step={5}
          value={[filters.maxPrice || 100]}
          onValueChange={(val) => updateFilter('maxPrice', val[0])}
          className="py-4"
        />
      </div>

      <div className="h-px bg-border/50" />

      {/* Gender */}
      <div className="space-y-4">
        <h3 className="font-display font-bold text-lg">Gender</h3>
        <div className="space-y-2">
          {['female', 'male'].map((gender) => (
            <div key={gender} className="flex items-center space-x-2">
              <Checkbox 
                id={gender} 
                checked={filters.gender === gender}
                onCheckedChange={(checked) => updateFilter('gender', checked ? gender : undefined)}
                className="border-primary/50 data-[state=checked]:bg-primary"
              />
              <Label htmlFor={gender} className="capitalize text-base cursor-pointer">
                {gender}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-border/50" />

      {/* Rating */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-display font-bold text-lg">Minimum Rating</h3>
          <span className="text-sm font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded-md">
            {filters.minRating}+ Stars
          </span>
        </div>
        <Slider
          defaultValue={[0]}
          max={5}
          step={0.5}
          value={[filters.minRating || 0]}
          onValueChange={(val) => updateFilter('minRating', val[0])}
          className="py-4"
        />
      </div>

      <Button 
        variant="outline" 
        className="w-full mt-8 border-dashed"
        onClick={() => setFilters({})}
      >
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Find Providers</h1>
            <p className="text-muted-foreground mt-1">
              Browse trusted professionals ready to help.
            </p>
          </div>

          {/* Mobile Filter Trigger */}
          <div className="md:hidden w-full">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="w-full gap-2">
                  <Filter className="w-4 h-4" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] overflow-y-auto">
                <SheetHeader className="mb-6">
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <FilterPanel />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-72 flex-shrink-0">
            <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/60 sticky top-24">
              <FilterPanel />
            </div>
          </aside>

          {/* Results Grid */}
          <main className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-[420px] bg-card rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-20 bg-card rounded-2xl border border-destructive/20">
                <p className="text-destructive font-semibold">Failed to load providers.</p>
                <Button 
                  variant="ghost" 
                  className="mt-4 text-primary"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </Button>
              </div>
            ) : providers && providers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {providers.map((provider) => (
                  <ProviderCard key={provider.id} provider={provider} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <X className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-bold text-foreground">No providers found</h3>
                <p className="text-muted-foreground mt-2 max-w-xs mx-auto">
                  Try adjusting your filters to see more results.
                </p>
                <Button 
                  className="mt-6"
                  variant="outline"
                  onClick={() => setFilters({})}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
