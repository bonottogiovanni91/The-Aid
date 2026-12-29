import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { HeartHandshake, Users, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";

export default function SelectRole() {
  const [, navigate] = useLocation();
  const [selected, setSelected] = useState<"user" | "caregiver" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  async function handleContinue() {
    if (!selected) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData.user) throw new Error("Not signed in");
      const { error: updateError } = await supabase.auth.updateUser({
        data: { role: selected },
      });
      if (updateError) throw updateError;
      queryClient.invalidateQueries({ queryKey: ["auth-user"] });
      navigate(selected === "caregiver" ? "/caregiver-dashboard" : "/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/25">
            <HeartHandshake className="text-white w-8 h-8" />
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
          <h1 className="text-3xl font-display font-bold text-center text-foreground mb-2">
            Welcome to THE AID
          </h1>
          <p className="text-muted-foreground text-center mb-8">
            How would you like to use THE AID?
          </p>

          <div className="grid grid-cols-1 gap-4 mb-8">
            {/* Family / User option */}
            <button
              data-testid="role-option-user"
              onClick={() => setSelected("user")}
              className={`relative flex items-start gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer ${
                selected === "user"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40 hover:bg-slate-50"
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                selected === "user" ? "bg-primary text-white" : "bg-slate-100 text-muted-foreground"
              }`}>
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">I'm looking for help</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Find trusted babysitters, caregivers, and house cleaners for your family.
                </p>
              </div>
              {selected === "user" && (
                <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>

            {/* Caregiver option */}
            <button
              data-testid="role-option-caregiver"
              onClick={() => setSelected("caregiver")}
              className={`relative flex items-start gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer ${
                selected === "caregiver"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40 hover:bg-slate-50"
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                selected === "caregiver" ? "bg-primary text-white" : "bg-slate-100 text-muted-foreground"
              }`}>
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">I'm a care professional</h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Offer your services as a babysitter, caregiver, or house cleaner.
                </p>
              </div>
              {selected === "caregiver" && (
                <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          </div>

          {error && (
            <p className="text-sm text-destructive text-center mb-4">{error}</p>
          )}

          <Button
            data-testid="button-continue"
            className="w-full h-12 text-base rounded-xl"
            disabled={!selected || isSubmitting}
            onClick={handleContinue}
          >
            {isSubmitting ? "Setting up your account..." : "Continue"}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
