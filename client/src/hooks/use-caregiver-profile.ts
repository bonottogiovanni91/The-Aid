import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { CaregiverProfile } from "@shared/types";

export function useCaregiverProfile() {
  return useQuery<CaregiverProfile | null>({
    queryKey: ["caregiver-profile"],
    retry: false,
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      const { data, error } = await supabase
        .from("caregiver_profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (!data) return null;
      const p = data as Record<string, unknown>;
      return {
        id: p.id as number,
        userId: p.user_id as string,
        serviceType: p.service_type as string,
        bio: p.bio as string,
        hourlyRate: p.hourly_rate as number,
        availability: p.availability as string,
        location: p.location as string,
        yearsOfExperience: p.years_of_experience as number,
        skills: p.skills as string,
      };
    },
  });
}

export function useSaveCaregiverProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (form: {
      serviceType: string;
      bio: string;
      hourlyRate: number;
      availability: string;
      location: string;
      yearsOfExperience: number;
      skills: string;
    }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not signed in");
      const { error } = await supabase.from("caregiver_profiles").upsert({
        user_id: user.id,
        service_type: form.serviceType,
        bio: form.bio,
        hourly_rate: form.hourlyRate,
        availability: form.availability,
        location: form.location,
        years_of_experience: form.yearsOfExperience,
        skills: form.skills,
      }, { onConflict: "user_id" });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["caregiver-profile"] });
    },
  });
}
