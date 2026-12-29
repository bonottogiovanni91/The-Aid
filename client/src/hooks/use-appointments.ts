import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Appointment } from "@shared/types";

export function useAppointments() {
  return useQuery<Appointment[]>({
    queryKey: ["appointments"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("appointments")
        .select("*")
        .order("date", { ascending: true });
      if (error) throw new Error(error.message);
      return (data ?? []).map(
        (a: Record<string, unknown>): Appointment => ({
          id: a.id as number,
          userId: a.user_id as string,
          providerId: a.provider_id as number,
          providerName: a.provider_name as string,
          providerRole: a.provider_role as string,
          date: a.date as string,
          startTime: a.start_time as string,
          duration: a.duration as number,
          status: a.status as string,
          notes: a.notes as string,
          createdAt: (a.created_at as string) ?? null,
        }),
      );
    },
  });
}

export function useCancelAppointment(onDone?: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase
        .from("appointments")
        .update({ status: "cancelled" })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      onDone?.();
    },
  });
}

export function useDeleteAppointment(onDone?: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from("appointments").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      onDone?.();
    },
  });
}
