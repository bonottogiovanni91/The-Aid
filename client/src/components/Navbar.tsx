import { Link, useLocation } from "wouter";
import { HeartHandshake, Menu, X, LayoutDashboard, LogOut, CalendarDays } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/use-auth";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const navLinks = [
    { name: "Find Help", href: "/providers" },
  ];

  const isActive = (path: string) => location === path;
  const dashboardHref = user?.role === "caregiver" ? "/caregiver-dashboard" : "/dashboard";

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group cursor-pointer">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/25 group-hover:scale-105 transition-transform duration-200">
              <HeartHandshake className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">
              THE AID
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(link.href) ? "text-primary font-bold" : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {!isLoading && (
              isAuthenticated ? (
                <div className="relative">
                  <button
                    data-testid="button-user-menu"
                    onClick={() => setUserMenuOpen((o) => !o)}
                    className="flex items-center gap-2 rounded-full px-3 py-1.5 hover:bg-accent transition-colors"
                  >
                    {user?.profileImageUrl ? (
                      <img
                        src={user.profileImageUrl}
                        alt="avatar"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                        {(user?.firstName?.[0] || user?.email?.[0] || "U").toUpperCase()}
                      </div>
                    )}
                    <span className="text-sm font-medium text-foreground">
                      {user?.firstName || "Account"}
                    </span>
                  </button>

                  {userMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setUserMenuOpen(false)}
                      />
                      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl border border-border shadow-lg z-20 py-1 overflow-hidden">
                        <Link href={dashboardHref}>
                          <div
                            data-testid="link-dashboard"
                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-accent cursor-pointer"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            Dashboard
                          </div>
                        </Link>
                        {user?.role === "user" && (
                          <Link href="/calendar">
                            <div
                              data-testid="link-calendar"
                              className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-accent cursor-pointer"
                              onClick={() => setUserMenuOpen(false)}
                            >
                              <CalendarDays className="w-4 h-4" />
                              My Calendar
                            </div>
                          </Link>
                        )}
                        <div className="border-t border-border my-1" />
                        <button
                          data-testid="button-logout"
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-accent w-full"
                          onClick={() => { logout(); setUserMenuOpen(false); }}
                        >
                          <LogOut className="w-4 h-4" />
                          Log Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <a href="/api/login">
                    <Button data-testid="button-login" variant="ghost" className="text-muted-foreground hover:text-foreground">
                      Log In
                    </Button>
                  </a>
                  <a href="/api/login">
                    <Button data-testid="button-signup" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                      Sign Up
                    </Button>
                  </a>
                </div>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <div
                  className="block px-3 py-3 rounded-md text-base font-medium text-foreground hover:text-primary hover:bg-primary/5 cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </div>
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <Link href={dashboardHref} onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full justify-center gap-2">
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    className="w-full justify-center gap-2 text-destructive"
                    onClick={() => { logout(); setIsOpen(false); }}
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out
                  </Button>
                </>
              ) : (
                <>
                  <a href="/api/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full justify-center">Log In</Button>
                  </a>
                  <a href="/api/login" onClick={() => setIsOpen(false)}>
                    <Button className="w-full justify-center">Sign Up</Button>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
