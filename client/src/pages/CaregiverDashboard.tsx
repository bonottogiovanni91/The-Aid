import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, MapPin, Clock, DollarSign, Award, BookOpen, Save, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/use-auth";
import { useCaregiverProfile, useSaveCaregiverProfile } from "@/hooks/use-caregiver-profile";
import { useToast } from "@/hooks/use-toast";

export default function CaregiverDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [saved, setSaved] = useState(false);

  const { data: profile, isLoading } = useCaregiverProfile();

  const [form, setForm] = useState({
    serviceType: "caregiver",
    bio: "",
    hourlyRate: "20",
    availability: "",
    location: "",
    yearsOfExperience: "0",
    skills: "",
  });

  useEffect(() => {
    if (profile) {
      setForm({
        serviceType: profile.serviceType,
        bio: profile.bio,
        hourlyRate: String(profile.hourlyRate),
        availability: profile.availability,
        location: profile.location,
        yearsOfExperience: String(profile.yearsOfExperience),
        skills: profile.skills,
      });
    }
  }, [profile?.id]);

  const saveMutation = useSaveCaregiverProfile();

  function handleSave() {
    saveMutation.mutate(
      {
        serviceType: form.serviceType,
        bio: form.bio,
        hourlyRate: Number(form.hourlyRate),
        availability: form.availability,
        location: form.location,
        yearsOfExperience: Number(form.yearsOfExperience),
        skills: form.skills,
      },
      {
        onSuccess: () => {
          setSaved(true);
          toast({ title: "Profile saved!", description: "Your profile has been updated successfully." });
          setTimeout(() => setSaved(false), 3000);
        },
        onError: () => {
          toast({ title: "Error", description: "Failed to save your profile. Please try again.", variant: "destructive" });
        },
      },
    );
  }

  const firstName = user?.firstName || "Caregiver";

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-display font-bold text-foreground mb-1">
            Your Caregiver Profile
          </h1>
          <p className="text-muted-foreground">
            Hi {firstName}! Complete your profile so families can find and book you.
          </p>
        </motion.div>

        {/* Profile form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white rounded-3xl border border-border shadow-sm p-8 space-y-6"
        >
          {/* Service type */}
          <div className="space-y-2">
            <Label htmlFor="serviceType" className="flex items-center gap-2 text-sm font-medium">
              <Award className="w-4 h-4 text-primary" />
              Type of Service
            </Label>
            <Select
              value={form.serviceType}
              onValueChange={(val) => setForm((f) => ({ ...f, serviceType: val }))}
            >
              <SelectTrigger id="serviceType" data-testid="select-service-type" className="rounded-xl">
                <SelectValue placeholder="Select your service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="babysitter">Babysitter</SelectItem>
                <SelectItem value="caregiver">Elderly Caregiver</SelectItem>
                <SelectItem value="cleaner">House Cleaner</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio" className="flex items-center gap-2 text-sm font-medium">
              <BookOpen className="w-4 h-4 text-primary" />
              About Me
            </Label>
            <Textarea
              id="bio"
              data-testid="input-bio"
              value={form.bio}
              onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
              placeholder="Describe your experience, strengths, and why families should choose you..."
              className="rounded-xl min-h-[120px] resize-none"
            />
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label htmlFor="skills" className="flex items-center gap-2 text-sm font-medium">
              <User className="w-4 h-4 text-primary" />
              Skills & Certifications
            </Label>
            <Input
              id="skills"
              data-testid="input-skills"
              value={form.skills}
              onChange={(e) => setForm((f) => ({ ...f, skills: e.target.value }))}
              placeholder="e.g. CPR certified, First Aid, Cooking, Dementia care..."
              className="rounded-xl"
            />
          </div>

          {/* Two columns: rate + experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hourlyRate" className="flex items-center gap-2 text-sm font-medium">
                <DollarSign className="w-4 h-4 text-primary" />
                Hourly Rate ($)
              </Label>
              <Input
                id="hourlyRate"
                data-testid="input-hourly-rate"
                type="number"
                min={1}
                value={form.hourlyRate}
                onChange={(e) => setForm((f) => ({ ...f, hourlyRate: e.target.value }))}
                placeholder="e.g. 25"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="yearsOfExperience" className="flex items-center gap-2 text-sm font-medium">
                <Award className="w-4 h-4 text-primary" />
                Years of Experience
              </Label>
              <Input
                id="yearsOfExperience"
                data-testid="input-years-experience"
                type="number"
                min={0}
                value={form.yearsOfExperience}
                onChange={(e) => setForm((f) => ({ ...f, yearsOfExperience: e.target.value }))}
                placeholder="e.g. 3"
                className="rounded-xl"
              />
            </div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center gap-2 text-sm font-medium">
              <MapPin className="w-4 h-4 text-primary" />
              Location
            </Label>
            <Input
              id="location"
              data-testid="input-location"
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              placeholder="e.g. New York, NY"
              className="rounded-xl"
            />
          </div>

          {/* Availability */}
          <div className="space-y-2">
            <Label htmlFor="availability" className="flex items-center gap-2 text-sm font-medium">
              <Clock className="w-4 h-4 text-primary" />
              Availability
            </Label>
            <Input
              id="availability"
              data-testid="input-availability"
              value={form.availability}
              onChange={(e) => setForm((f) => ({ ...f, availability: e.target.value }))}
              placeholder="e.g. Weekdays 8am-6pm, Saturdays"
              className="rounded-xl"
            />
          </div>

          {/* Save button */}
          <div className="pt-2">
            <Button
              data-testid="button-save-profile"
              className="w-full h-12 rounded-xl text-base"
              onClick={handleSave}
              disabled={saveMutation.isPending}
            >
              {saveMutation.isPending ? (
                "Saving..."
              ) : saved ? (
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" /> Saved!
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Save className="w-5 h-5" /> Save Profile
                </span>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Status card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-6 bg-primary/5 border border-primary/20 rounded-2xl p-5"
        >
          <p className="text-sm text-primary font-medium">
            {isLoading
              ? "Checking your profile status..."
              : `Your profile is ${profile ? "active and visible" : "not yet published"}. Complete all fields and save to become discoverable by families.`}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
