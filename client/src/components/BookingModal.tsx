import { useState } from "react";
import { motion } from "framer-motion";
import { X, CalendarDays, Clock, FileText, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/lib/supabase";
import type { Provider } from "@shared/types";

interface BookingModalProps {
  provider: Provider;
  onClose: () => void;
}

const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00",
];

const DURATIONS = [1, 2, 3, 4, 6, 8];

export function BookingModal({ provider, onClose }: BookingModalProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const todayStr = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [duration, setDuration] = useState(2);
  const [notes, setNotes] = useState("");
  const [success, setSuccess] = useState(false);

  const bookMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("appointments").insert({
        provider_id: provider.id,
        provider_name: provider.name,
        provider_role: provider.role,
        date,
        start_time: startTime,
        duration,
        notes,
        status: "pending",
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      setSuccess(true);
    },
    onError: () => {
      toast({
        title: "Booking failed",
        description: "Please try again or log in first.",
        variant: "destructive",
      });
    },
  });

  function formatTime12(time: string) {
    const [h, m] = time.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 || 12;
    return `${h12}:${String(m).padStart(2, "0")} ${period}`;
  }

  const cost = provider.hourlyRate * duration;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {success ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-display font-bold text-foreground mb-2">Booking Requested!</h3>
            <p className="text-muted-foreground mb-2">
              Your appointment with <strong>{provider.name}</strong> has been submitted.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              {new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              {" · "}{formatTime12(startTime)} · {duration}h
            </p>
            <div className="flex gap-3">
              <Button
                data-testid="button-view-calendar"
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={() => { onClose(); window.location.href = "/calendar"; }}
              >
                View Calendar
              </Button>
              <Button
                data-testid="button-booking-done"
                className="flex-1 rounded-xl"
                onClick={onClose}
              >
                Done
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-xl font-display font-bold text-foreground">Book Appointment</h3>
                <p className="text-sm text-muted-foreground">{provider.name} · ${provider.hourlyRate}/hr</p>
              </div>
              <button
                data-testid="button-close-modal"
                className="p-1.5 rounded-lg hover:bg-slate-100 text-muted-foreground"
                onClick={onClose}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Login warning */}
            {!isAuthenticated && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
                You need to <a href="/login" className="font-semibold underline">log in</a> to book an appointment.
              </div>
            )}

            <div className="space-y-5">
              {/* Date */}
              <div className="space-y-2">
                <Label htmlFor="booking-date" className="flex items-center gap-2 text-sm font-medium">
                  <CalendarDays className="w-4 h-4 text-primary" />
                  Date
                </Label>
                <input
                  id="booking-date"
                  data-testid="input-booking-date"
                  type="date"
                  min={todayStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
                />
              </div>

              {/* Time */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-medium">
                  <Clock className="w-4 h-4 text-primary" />
                  Start Time
                </Label>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      data-testid={`time-slot-${t}`}
                      onClick={() => setStartTime(t)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                        startTime === t
                          ? "bg-primary text-white border-primary"
                          : "bg-white border-border hover:border-primary/40 text-foreground"
                      }`}
                    >
                      {formatTime12(t)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-medium">
                  <Clock className="w-4 h-4 text-primary" />
                  Duration
                </Label>
                <div className="flex gap-2">
                  {DURATIONS.map((d) => (
                    <button
                      key={d}
                      data-testid={`duration-${d}`}
                      onClick={() => setDuration(d)}
                      className={`flex-1 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                        duration === d
                          ? "bg-primary text-white border-primary"
                          : "bg-white border-border hover:border-primary/40 text-foreground"
                      }`}
                    >
                      {d}h
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="booking-notes" className="flex items-center gap-2 text-sm font-medium">
                  <FileText className="w-4 h-4 text-primary" />
                  Notes (optional)
                </Label>
                <Textarea
                  id="booking-notes"
                  data-testid="input-booking-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any special requests or information..."
                  className="rounded-xl resize-none min-h-[80px]"
                />
              </div>

              {/* Cost summary */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-border/50 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Estimated cost</p>
                  <p className="text-2xl font-bold text-foreground">${cost}</p>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <p>${provider.hourlyRate}/hr × {duration}h</p>
                  {date && <p className="font-medium text-foreground mt-1">
                    {new Date(date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    {" · "}{formatTime12(startTime)}
                  </p>}
                </div>
              </div>

              <Button
                data-testid="button-confirm-booking"
                className="w-full h-12 rounded-xl text-base"
                onClick={() => bookMutation.mutate()}
                disabled={!date || !isAuthenticated || bookMutation.isPending}
              >
                {bookMutation.isPending ? "Booking..." : "Confirm Booking"}
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
