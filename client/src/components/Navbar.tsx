import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import {
  User,
  Menu,
  X,
  ChevronRight,
  Settings,
  Grid,
  Zap,
  MapPin,
  Compass,
  LayoutGrid,
  GraduationCap,
  Bell,
  Search,
  BookOpen,
  Radio,
  Fingerprint
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const { user, logoutMutation } = useAuth();
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Node Matrix", href: "/venues", icon: Search },
    { name: "Temporal Hub", href: "/my-bookings", icon: Radio },
  ];

  if (user?.isAdmin) {
    navLinks.push({ name: "Grid Admin", href: "/admin", icon: Settings });
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-1000 ${isScrolled ? "py-4 md:py-6" : "py-10 md:py-12"}`}
    >
      <div className="venue-grid-container px-6 md:px-12">
        <nav className={`relative px-10 py-6 flex items-center justify-between transition-all duration-1000 bg-card/60 backdrop-blur-[40px] border border-white/5 shadow-3xl rounded-[3rem] ${isScrolled ? "scale-[0.97] border-primary/20 bg-card/80" : "scale-100"}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 rounded-[3rem] pointer-events-none" />

          {/* Brand */}
          <Link href="/" className="flex items-center gap-6 group relative z-10">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white rounded-2xl shadow-[0_0_30px_rgba(225,29,72,0.4)] transition-all group-hover:rotate-12 group-hover:scale-110">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-2xl md:text-3xl tracking-tighter text-white uppercase italic heading-serif leading-none">
                CAMPUS<span className="text-secondary text-glow-purple">GRID_</span>
              </span>
              <div className="flex items-center gap-3 mt-2 px-4 py-1.5 bg-white/5 rounded-full border border-white/5 shadow-inner">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(225,29,72,0.8)]" />
                <span className="text-[9px] text-white/50 font-black tracking-[0.4em] uppercase">Matrix Node System</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-16 relative z-10">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className={`text-[11px] font-black uppercase tracking-[0.4em] transition-all flex items-center gap-4 group italic ${location === link.href ? "text-primary px-8 py-3 bg-primary/10 rounded-2xl border border-primary/30 shadow-[0_0_40px_rgba(225,29,72,0.2)]" : "text-white/30 hover:text-white"}`}>
                  <link.icon className={`w-5 h-5 transition-transform group-hover:scale-125 ${location === link.href ? "text-primary" : "text-white/20"}`} />
                  {link.name}
                </a>
              </Link>
            ))}
          </div>

          {/* User Section */}
          <div className="flex items-center gap-8 relative z-10">
            {user ? (
              <div className="hidden sm:flex items-center gap-6">
                <Link href="/profile">
                  <div className="flex flex-col items-end pr-6 border-r border-white/5 cursor-pointer group">
                    <span className="text-xs font-black text-white uppercase tracking-[0.2em] group-hover:text-primary transition-colors">{user.username}</span>
                    <span className="text-[9px] font-bold text-white/20 uppercase tracking-[0.4em] mt-1.5 italic transition-colors">
                      {user.isAdmin ? 'Registrar_Node' : 'Fellow_Profile'}
                    </span>
                  </div>
                </Link>
                <button
                  onClick={() => logoutMutation.mutate()}
                  className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white/30 hover:text-primary hover:border-primary/40 hover:-translate-y-1 shadow-2xl transition-all group"
                >
                  <Fingerprint className="w-6 h-6 group-hover:scale-125 transition-transform" />
                </button>
              </div>
            ) : (
              <Link href="/auth">
                <button className="venue-grid-btn venue-grid-btn-primary h-16 px-12 rounded-[1.5rem] hidden sm:flex text-[10px] font-black group overflow-hidden relative shadow-3xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  INITIALIZE_SYNC
                  <Zap className="w-5 h-5 ml-4 fill-current" />
                </button>
              </Link>
            )}

            {/* Mobile Toggle */}
            <button
              className="lg:hidden w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white shadow-3xl transition-all active:scale-90 hover:border-primary/40"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed inset-x-8 top-40 z-50 lg:hidden"
          >
            <div className="venue-grid-card p-10 bg-card border border-white/10 shadow-[0_50px_150px_rgba(0,0,0,0.9)]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
              <div className="space-y-6 relative z-10">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <a
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between p-8 rounded-[2rem] transition-all duration-500 group ${location === link.href ? "bg-primary/20 border border-primary/40 text-white" : "text-white/30 hover:bg-white/5 hover:text-white"}`}
                    >
                      <div className="flex items-center gap-6">
                        <link.icon className={`w-7 h-7 transition-all ${location === link.href ? "text-primary scale-110" : "text-white/20 group-hover:text-primary"}`} />
                        <span className="text-[11px] font-black uppercase tracking-[0.5em] italic">{link.name}</span>
                      </div>
                      <ChevronRight className="w-6 h-6 opacity-20" />
                    </a>
                  </Link>
                ))}
                {!user ? (
                  <Link href="/auth">
                    <button className="venue-grid-btn venue-grid-btn-primary w-full h-20 rounded-[2rem] mt-10 text-[11px] font-black shadow-3xl italic">
                      PROVISION_SYNC_NODE
                    </button>
                  </Link>
                ) : (
                  <button
                    onClick={() => logoutMutation.mutate()}
                    className="venue-grid-btn venue-grid-btn-outline w-full h-20 rounded-[2rem] mt-10 text-[11px] font-black shadow-3xl italic"
                  >
                    TERMINATE_NODE_SESSION
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
