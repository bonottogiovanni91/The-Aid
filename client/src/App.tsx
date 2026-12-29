import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import Providers from "@/pages/Providers";
import ProviderDetail from "@/pages/ProviderDetail";
import SelectRole from "@/pages/SelectRole";
import UserDashboard from "@/pages/UserDashboard";
import CaregiverDashboard from "@/pages/CaregiverDashboard";
import CalendarPage from "@/pages/CalendarPage";
import AuthPage from "@/pages/AuthPage";
import NotFound from "@/pages/not-found";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, type ComponentType } from "react";

function AuthRedirectGuard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [location, navigate] = useLocation();

  useEffect(() => {
    if (isLoading) return;

    // If authenticated but no role set, redirect to role selection
    // (unless already on select-role page)
    if (isAuthenticated && !user?.role && location !== "/select-role") {
      navigate("/select-role");
    }
  }, [isAuthenticated, isLoading, user?.role, location, navigate]);

  return null;
}

function GuestRoute({ component: Component }: { component: ComponentType }) {
  const { isAuthenticated, isLoading } = useAuth();
  const [, navigate] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    navigate("/dashboard");
    return null;
  }

  return <Component />;
}

function ProtectedRoute({ component: Component, requiredRole }: { component: ComponentType; requiredRole?: string }) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [, navigate] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  if (!user?.role) {
    navigate("/select-role");
    return null;
  }

  if (requiredRole && user.role !== requiredRole) {
    navigate(user.role === "caregiver" ? "/caregiver-dashboard" : "/dashboard");
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen font-body text-foreground bg-background">
      <AuthRedirectGuard />
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/providers" component={Providers} />
          <Route path="/providers/:id" component={ProviderDetail} />
          <Route path="/select-role" component={SelectRole} />
          <Route path="/login">
            {() => <GuestRoute component={() => <AuthPage mode="login" />} />}
          </Route>
          <Route path="/signup">
            {() => <GuestRoute component={() => <AuthPage mode="signup" />} />}
          </Route>
          <Route path="/dashboard">
            {() => <ProtectedRoute component={UserDashboard} requiredRole="user" />}
          </Route>
          <Route path="/caregiver-dashboard">
            {() => <ProtectedRoute component={CaregiverDashboard} requiredRole="caregiver" />}
          </Route>
          <Route path="/calendar">
            {() => <ProtectedRoute component={CalendarPage} />}
          </Route>
          <Route path="/providers/:id/edit" component={NotFound} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
