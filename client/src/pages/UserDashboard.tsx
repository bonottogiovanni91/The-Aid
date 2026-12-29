import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, Heart, Clock, Star, Baby, UserRound, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export default function UserDashboard() {
  const { user } = useAuth();

  const firstName = user?.firstName || "there";

  const quickLinks = [
    {
      icon: Baby,
      label: "Find a Babysitter",
      href: "/providers?role=babysitter",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: UserRound,
      label: "Find a Caregiver",
      href: "/providers?role=caregiver",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Sparkles,
      label: "Find a Cleaner",
      href: "/providers?role=cleaner",
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Welcome header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-display font-bold text-foreground mb-1">
            Welcome back, {firstName}!
          </h1>
          <p className="text-muted-foreground">Find trusted help for your home and family.</p>
        </motion.div>

        {/* Quick search bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-8"
        >
          <Link href="/providers">
            <div
              data-testid="link-browse-all"
              className="flex items-center gap-3 bg-white rounded-2xl border border-border px-5 py-4 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-200 cursor-pointer group"
            >
              <Search className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                Search for care providers near you...
              </span>
            </div>
          </Link>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mb-10"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Browse by category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {quickLinks.map((ql) => (
              <Link key={ql.label} href={ql.href}>
                <div
                  data-testid={`link-category-${ql.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="flex items-center gap-3 bg-white rounded-2xl border border-border p-5 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-primary/30 transition-all duration-200 cursor-pointer group"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${ql.color}`}>
                    <ql.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {ql.label}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground/40 group-hover:text-primary transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Info cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-4 text-blue-600">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Vetted Professionals</h3>
            <p className="text-sm text-muted-foreground">Every provider is background-checked and interviewed.</p>
          </div>
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center mb-4 text-yellow-600">
              <Star className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Verified Reviews</h3>
            <p className="text-sm text-muted-foreground">Read honest reviews from families like yours.</p>
          </div>
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center mb-4 text-green-600">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">Flexible Scheduling</h3>
            <p className="text-sm text-muted-foreground">Find help that fits your timetable, even last-minute.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
