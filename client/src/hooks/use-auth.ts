import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { AppUser } from "@shared/types";

export function useAuth() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["auth-user"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      const role = (user.app_metadata as Record<string, unknown> | null)?.role as string | null;
      const meta = user.user_metadata as Record<string, string | null> | null;
      const appUser: AppUser = {
        id: user.id,
        email: user.email ?? null,
        firstName: meta?.first_name ?? meta?.full_name?.split(" ")[0] ?? null,
        lastName: meta?.last_name ?? null,
        role: role ?? null,
      };
      return appUser;
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await supabase.auth.signOut();
      queryClient.setQueryData(["auth-user"], null);
      window.location.href = "/";
    },
  });

  return {
    user: data ?? null,
    isLoading,
    isAuthenticated: !!data,
    logout: logoutMutation.mutate,
    isLoggingOut: logoutMutation.isPending,
  };
}
