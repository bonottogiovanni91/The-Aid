import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CalendarDays, Clock, User, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppointments, useCancelAppointment, useDeleteAppointment } from "@/hooks/use-appointments";
import type { Appointment } from "@shared/types";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function statusColor(status: string) {
  if (status === "confirmed") return "bg-green-500";
  if (status === "cancelled") return "bg-red-400";
  return "bg-primary";
}

function statusLabel(status: string) {
  if (status === "confirmed") return "Confirmed";
  if (status === "cancelled") return "Cancelled";
  return "Pending";
}

function statusBadgeClass(status: string) {
  if (status === "confirmed") return "bg-green-100 text-green-700 border-green-200";
  if (status === "cancelled") return "bg-red-100 text-red-600 border-red-200";
  return "bg-blue-100 text-blue-700 border-blue-200";
}

export default function CalendarPage() {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const { data: appointments = [], isLoading } = useAppointments();

  const cancelMutation = useCancelAppointment(() => {
    setSelectedAppointment(null);
  });

  const deleteMutation = useDeleteAppointment(() => {
    setSelectedAppointment(null);
  });

  // Build calendar grid
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null);

  function toDateStr(day: number) {
    return `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function getAppointmentsForDate(dateStr: string) {
    return appointments.filter((a) => a.date === dateStr);
  }

  const selectedDayAppointments = selectedDate ? getAppointmentsForDate(selectedDate) : [];

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  // All upcoming appointments (not cancelled, date >= today)
  const upcoming = appointments
    .filter((a) => a.date >= todayStr && a.status !== "cancelled")
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold text-foreground mb-1">My Calendar</h1>
          <p className="text-muted-foreground">View and manage your booked appointments.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl border border-border shadow-sm p-6">
              {/* Month navigation */}
              <div className="flex items-center justify-between mb-6">
                <button
                  data-testid="button-prev-month"
                  onClick={prevMonth}
                  className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-foreground" />
                </button>
                <h2 className="text-xl font-display font-bold text-foreground">
                  {MONTHS[viewMonth]} {viewYear}
                </h2>
                <button
                  data-testid="button-next-month"
                  onClick={nextMonth}
                  className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-foreground" />
                </button>
              </div>

              {/* Day labels */}
              <div className="grid grid-cols-7 mb-2">
                {DAYS.map((d) => (
                  <div key={d} className="text-center text-xs font-semibold text-muted-foreground py-1">
                    {d}
                  </div>
                ))}
              </div>

              {/* Calendar cells */}
              <div className="grid grid-cols-7 gap-1">
                {cells.map((day, idx) => {
                  if (!day) return <div key={idx} className="h-14" />;
                  const dateStr = toDateStr(day);
                  const dayAppts = getAppointmentsForDate(dateStr);
                  const isToday = dateStr === todayStr;
                  const isSelected = dateStr === selectedDate;
                  const isPast = dateStr < todayStr;

                  return (
                    <button
                      key={idx}
                      data-testid={`calendar-day-${dateStr}`}
                      onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                      className={`relative h-14 rounded-xl flex flex-col items-center justify-start pt-1.5 transition-all duration-150 ${
                        isSelected
                          ? "bg-primary text-white shadow-md shadow-primary/30"
                          : isToday
                          ? "bg-primary/10 text-primary font-bold"
                          : isPast
                          ? "text-muted-foreground/50 hover:bg-slate-50"
                          : "hover:bg-slate-50 text-foreground"
                      }`}
                    >
                      <span className={`text-sm font-medium leading-none mb-1 ${isSelected ? "text-white" : ""}`}>
                        {day}
                      </span>
                      {/* Appointment dots */}
                      {dayAppts.length > 0 && (
                        <div className="flex gap-0.5 flex-wrap justify-center px-1">
                          {dayAppts.slice(0, 3).map((a, i) => (
                            <div
                              key={i}
                              className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-white/80" : statusColor(a.status)}`}
                            />
                          ))}
                          {dayAppts.length > 3 && (
                            <span className={`text-xs ${isSelected ? "text-white/80" : "text-muted-foreground"}`}>
                              +{dayAppts.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary" /> Pending
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-green-500" /> Confirmed
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-red-400" /> Cancelled
                </div>
              </div>
            </div>

            {/* Selected day appointments */}
            {selectedDate && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 bg-white rounded-3xl border border-border shadow-sm p-6"
              >
                <h3 className="font-display font-bold text-lg text-foreground mb-4">
                  {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", {
                    weekday: "long", month: "long", day: "numeric"
                  })}
                </h3>
                {selectedDayAppointments.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No appointments on this day.</p>
                ) : (
                  <div className="space-y-3">
                    {selectedDayAppointments.map((appt) => (
                      <div
                        key={appt.id}
                        data-testid={`appointment-card-${appt.id}`}
                        className="flex items-center gap-4 p-4 rounded-2xl border border-border hover:border-primary/30 hover:bg-slate-50 cursor-pointer transition-colors"
                        onClick={() => setSelectedAppointment(appt)}
                      >
                        <div className={`w-2 h-10 rounded-full flex-shrink-0 ${statusColor(appt.status)}`} />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground truncate">{appt.providerName}</p>
                          <p className="text-sm text-muted-foreground capitalize">{appt.providerRole}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-sm font-medium text-foreground">{appt.startTime}</p>
                          <p className="text-xs text-muted-foreground">{appt.duration}h</p>
                        </div>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full border ${statusBadgeClass(appt.status)}`}>
                          {statusLabel(appt.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </motion.div>

          {/* Sidebar - Upcoming */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-3xl border border-border shadow-sm p-6">
              <h3 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-primary" />
                Upcoming
              </h3>
              {isLoading ? (
                <div className="flex justify-center py-4">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              ) : upcoming.length === 0 ? (
                <div className="text-center py-6">
                  <CalendarDays className="w-10 h-10 text-muted-foreground/30 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No upcoming appointments.</p>
                  <p className="text-xs text-muted-foreground mt-1">Book a provider to get started.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {upcoming.map((appt) => (
                    <div
                      key={appt.id}
                      className="p-3 rounded-xl border border-border hover:border-primary/30 hover:bg-slate-50 cursor-pointer transition-colors"
                      onClick={() => { setSelectedAppointment(appt); setSelectedDate(appt.date); setViewMonth(new Date(appt.date).getMonth()); setViewYear(new Date(appt.date).getFullYear()); }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-medium text-sm text-foreground truncate">{appt.providerName}</p>
                          <p className="text-xs text-muted-foreground capitalize">{appt.providerRole}</p>
                        </div>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border flex-shrink-0 ${statusBadgeClass(appt.status)}`}>
                          {statusLabel(appt.status)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <CalendarDays className="w-3 h-3" />
                          {new Date(appt.date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {appt.startTime} · {appt.duration}h
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="bg-white rounded-3xl border border-border shadow-sm p-6">
              <h3 className="font-display font-bold text-base text-foreground mb-4">Summary</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-slate-50">
                  <p className="text-2xl font-bold text-foreground">{appointments.filter(a => a.status !== "cancelled").length}</p>
                  <p className="text-xs text-muted-foreground">Total</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-green-50">
                  <p className="text-2xl font-bold text-green-700">{appointments.filter(a => a.status === "confirmed").length}</p>
                  <p className="text-xs text-muted-foreground">Confirmed</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-blue-50">
                  <p className="text-2xl font-bold text-blue-700">{appointments.filter(a => a.status === "pending").length}</p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-red-50">
                  <p className="text-2xl font-bold text-red-600">{appointments.filter(a => a.status === "cancelled").length}</p>
                  <p className="text-xs text-muted-foreground">Cancelled</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Appointment detail modal */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-4"
          onClick={() => setSelectedAppointment(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-display font-bold text-foreground">Appointment Details</h3>
              <button
                className="p-1 rounded-lg hover:bg-slate-100 text-muted-foreground"
                onClick={() => setSelectedAppointment(null)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{selectedAppointment.providerName}</p>
                  <p className="text-sm text-muted-foreground capitalize">{selectedAppointment.providerRole}</p>
                </div>
                <span className={`ml-auto text-xs font-medium px-2 py-1 rounded-full border ${statusBadgeClass(selectedAppointment.status)}`}>
                  {statusLabel(selectedAppointment.status)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">Date</p>
                  <p className="font-medium text-foreground text-sm">
                    {new Date(selectedAppointment.date + "T00:00:00").toLocaleDateString("en-US", {
                      weekday: "short", month: "short", day: "numeric"
                    })}
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">Time</p>
                  <p className="font-medium text-foreground text-sm">
                    {selectedAppointment.startTime} · {selectedAppointment.duration}h
                  </p>
                </div>
              </div>

              {selectedAppointment.notes && (
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-xs text-muted-foreground mb-1">Notes</p>
                  <p className="text-sm text-foreground">{selectedAppointment.notes}</p>
                </div>
              )}
            </div>

            {selectedAppointment.status !== "cancelled" && (
              <div className="flex gap-3">
                <Button
                  data-testid="button-cancel-appointment"
                  variant="outline"
                  className="flex-1 rounded-xl border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
                  onClick={() => cancelMutation.mutate(selectedAppointment.id)}
                  disabled={cancelMutation.isPending}
                >
                  Cancel Appointment
                </Button>
                <Button
                  data-testid="button-delete-appointment"
                  variant="ghost"
                  size="icon"
                  className="rounded-xl text-muted-foreground hover:text-destructive hover:bg-red-50"
                  onClick={() => deleteMutation.mutate(selectedAppointment.id)}
                  disabled={deleteMutation.isPending}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            )}

            {selectedAppointment.status === "cancelled" && (
              <Button
                data-testid="button-delete-cancelled"
                variant="outline"
                className="w-full rounded-xl border-red-200 text-red-600 hover:bg-red-50"
                onClick={() => deleteMutation.mutate(selectedAppointment.id)}
                disabled={deleteMutation.isPending}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Remove from Calendar
              </Button>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
