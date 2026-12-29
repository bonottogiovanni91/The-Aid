import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Provider } from "@shared/types";

export interface ProviderFilters {
  role?: string;
  maxPrice?: number;
  gender?: string;
  minRating?: number;
}

function fetchProviders(filters?: ProviderFilters) {
  return async () => {
    let query = supabase.from("providers").select("*");
    if (filters?.role) query = query.eq("role", filters.role);
    if (filters?.gender) query = query.eq("gender", filters.gender);
    if (filters?.maxPrice != null) query = query.lte("hourly_rate", filters.maxPrice);
    if (filters?.minRating != null) query = query.gte("rating", filters.minRating);
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data ?? []).map(
      (p: Record<string, unknown>): Provider => ({
        id: p.id as number,
        name: p.name as string,
        role: p.role as string,
        age: p.age as number,
        hourlyRate: p.hourly_rate as number,
        gender: p.gender as string,
        rating: (p.rating as number) ?? 0,
        reviewCount: (p.review_count as number) ?? 0,
        bio: p.bio as string,
        imageUrl: p.image_url as string,
        location: p.location as string,
      }),
    );
  };
}

export function useProviders(filters?: ProviderFilters) {
  return useQuery<Provider[]>({
    queryKey: ["providers", filters ?? {}],
    queryFn: fetchProviders(filters),
  });
}

export function useProvider(id: number) {
  return useQuery<Provider | null>({
    queryKey: ["provider", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("providers")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (!data) return null;
      const p = data as Record<string, unknown>;
      return {
        id: p.id as number,
        name: p.name as string,
        role: p.role as string,
        age: p.age as number,
        hourlyRate: p.hourly_rate as number,
        gender: p.gender as string,
        rating: (p.rating as number) ?? 0,
        reviewCount: (p.review_count as number) ?? 0,
        bio: p.bio as string,
        imageUrl: p.image_url as string,
        location: p.location as string,
      };
    },
    enabled: !!id,
  });
}
