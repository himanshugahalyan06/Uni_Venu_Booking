import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import React, { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import NotFound from "@/pages/not-found";
import ErrorBoundary from "@/components/ErrorBoundary";

// Lazy Loaded Pages
const Home = lazy(() => import("@/pages/Home"));
const Venues = lazy(() => import("@/pages/Venues"));
const VenueDetail = lazy(() => import("@/pages/VenueDetail"));
const MyBookings = lazy(() => import("@/pages/MyBookings"));
const AuthPage = lazy(() => import("@/pages/AuthPage"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const Profile = lazy(() => import("@/pages/Profile"));
const BookVenue = lazy(() => import("@/pages/BookVenue"));

const BootFallback = () => (
  <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden">
    {/* Dual Aura Glows */}
    <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[200px] opacity-30 animate-pulse" />
    <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[200px] opacity-20 animate-pulse" />

    <div className="relative">
      <motion.div
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 1.15, 1],
          borderColor: ["rgba(225, 29, 72, 0.4)", "rgba(147, 51, 234, 0.4)", "rgba(225, 29, 72, 0.4)"]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="w-40 h-40 border-4 border-t-primary border-r-secondary border-b-primary/40 border-l-secondary/40 rounded-[3rem] relative z-10 shadow-[0_0_50px_rgba(225,29,72,0.2)]"
      />
      <motion.div
        animate={{ scale: [1, 1.6, 1], opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-primary/30 blur-3xl rounded-full"
      />
    </div>

    <div className="flex flex-col items-center gap-10 mt-20 relative z-10 px-8 text-center">
      <div className="flex flex-col gap-3">
        <span className="text-[12px] font-black tracking-[1.5em] text-white/50 uppercase leading-none ml-4">
          UNIVERSITY PORTAL
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase heading-serif">
          Loading <span className="text-primary text-glow">UniVenue</span>
        </h1>
      </div>

      <div className="flex gap-4">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -15, 0],
              opacity: [0.2, 1, 0.2],
              backgroundColor: i % 2 === 0 ? "#E11D48" : "#9333EA"
            }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
            className="w-2 h-2 rounded-full shadow-[0_0_15px_rgba(225,29,72,0.6)]"
          />
        ))}
      </div>
      <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.5em] animate-pulse">
        Preparing your campus experience...
      </p>
    </div>
  </div>
);

function ProtectedRoute({
  component: Component,
  adminOnly = false,
}: {
  component: React.ComponentType<any>;
  adminOnly?: boolean;
}) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <BootFallback />;
  if (!user) return <Redirect to="/auth" />;
  if (adminOnly && !user.isAdmin) return <Redirect to="/" />;

  return <Component />;
}

function Router() {
  return (
    <Suspense fallback={<BootFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/auth" component={AuthPage} />
        <Route path="/venues" component={Venues} />
        <Route path="/venues/:id" component={VenueDetail} />
        <Route path="/book/:id">
          <ProtectedRoute component={BookVenue} />
        </Route>

        {/* Protected Routes */}
        <Route path="/profile">
          <ProtectedRoute component={Profile} />
        </Route>
        <Route path="/my-bookings">
          <ProtectedRoute component={MyBookings} />
        </Route>
        <Route path="/admin">
          <ProtectedRoute component={AdminDashboard} adminOnly />
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
