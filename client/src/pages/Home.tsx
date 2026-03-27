import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Search,
  Calendar,
  ShieldCheck,
  Zap,
  MapPin,
  Users,
  Activity,
  BookOpen,
  GraduationCap,
  School,
  Clock,
  Globe,
  Star,
  LayoutGrid,
  ChevronDown,
  Building,
  Radio,
  Cpu,
  Fingerprint
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  return (
    <div ref={containerRef} className="min-h-screen bg-background flex flex-col selection:bg-primary/50 relative overflow-hidden bg-grid-modern">
      <SEO title="Home" description="UniVenue — Your university's centralized platform for discovering and booking campus venues for academic events and activities." />

      {/* Ambient Glow Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-40 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary/20 rounded-full blur-[300px] pointer-events-none opacity-30 animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-primary/5 rounded-full blur-[200px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 pt-44 md:pt-64 pb-32 relative z-10">
        <div className="venue-grid-container px-6 md:px-12">
          {/* Hero Section */}
          <motion.div
            style={{ opacity, scale }}
            className="flex flex-col items-center text-center max-w-7xl mx-auto mb-40 md:mb-64"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-5 px-10 py-4 bg-white/[0.03] border border-white/10 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.5em] text-primary mb-16 shadow-3xl backdrop-blur-3xl group cursor-help transition-all hover:border-primary/50 not-italic"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              University Venue Booking — Online
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="h1-hero text-white mb-16 leading-[0.85] uppercase tracking-tighter italic lg:text-[11rem]"
            >
              CAMPUS<br />
              <span className="text-secondary tracking-tighter not-italic text-glow-purple">VENUE</span><br />
              BOOKING.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl md:text-3xl text-white/40 max-w-4xl leading-relaxed mb-24 font-medium not-italic border-l-4 border-primary/40 pl-12 underline decoration-primary/10 underline-offset-[16px] decoration-4"
            >
              Your university's centralized platform for booking auditoriums, seminar halls,
              labs, and campus venues for academic events and activities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center justify-center gap-10"
            >
              <Link href="/venues">
                <button className="venue-grid-btn venue-grid-btn-primary h-24 px-16 rounded-[2rem] group text-sm font-black shadow-[0_0_100px_rgba(225,29,72,0.4)] relative overflow-hidden not-italic tracking-widest">
                  <span className="relative z-10 flex items-center">
                    Browse Venues
                    <ArrowRight className="w-7 h-7 ml-6 group-hover:translate-x-4 transition-transform duration-500" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </button>
              </Link>
              <Link href="/my-bookings">
                <button className="venue-grid-btn venue-grid-btn-outline h-24 px-16 rounded-[2rem] text-sm font-black bg-white/[0.02] hover:bg-white/[0.05] shadow-3xl group not-italic tracking-widest">
                  <span className="group-hover:text-glow transition-all">My Bookings</span>
                </button>
              </Link>
            </motion.div>
          </motion.div>


          {/* Features Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 py-40 relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />

            <section className="space-y-16">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase leading-[0.85] heading-serif italic">
                  SEAMLESS<br />
                  <span className="text-primary text-glow underline underline-offset-[10px] decoration-secondary/30">BOOKING.</span>
                </h2>
              </motion.div>

              <p className="text-xl md:text-2xl text-white/40 leading-relaxed max-w-2xl not-italic border-l-8 border-secondary/60 pl-14 underline decoration-secondary/10 underline-offset-[16px] hover:text-white/60 transition-colors">
                The backbone of your academic resource management.
                Book auditoriums for symposiums, labs for research, or seminar halls for guest lectures — all in one place.
              </p>

              <div className="grid grid-cols-1 gap-12 mt-24">
                {[
                  { title: "Smart Scheduling", desc: "Conflict-free slot allocation with real-time availability.", icon: Calendar },
                  { title: "Venue Discovery", desc: "Browse and filter venues by type, capacity, and amenities.", icon: MapPin },
                  { title: "Verified Access", desc: "University-authenticated booking with role-based permissions.", icon: ShieldCheck },
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="flex gap-12 group cursor-default pb-8 border-b border-white/[0.03] hover:border-primary/20 transition-all"
                  >
                    <div className="w-20 h-20 rounded-[1.5rem] bg-white/[0.02] border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-2xl group-hover:scale-110 group-hover:-rotate-3 shrink-0">
                      <feature.icon className="w-10 h-10" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-white uppercase tracking-wider mb-4 group-hover:text-primary transition-colors not-italic">{feature.title}</h4>
                      <p className="text-[12px] text-white/20 font-bold tracking-widest uppercase not-italic group-hover:text-white/40">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="relative group perspective-1000">
              <motion.div
                initial={{ opacity: 0, rotateY: 20, x: 50 }}
                whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="venue-grid-card h-full p-4 bg-slate-900 overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.9)] group-hover:rotate-1 transition-transform duration-1000"
              >
                <div className="relative w-full h-full overflow-hidden rounded-[2.2rem]">
                  <img
                    src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200"
                    alt="University Campus"
                    className="w-full h-full object-cover opacity-50 transition-all duration-[2000ms] group-hover:scale-110 group-hover:rotate-2 group-hover:brightness-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20 mix-blend-color" />

                  <div className="absolute inset-0 flex flex-col justify-end p-20">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="inline-flex items-center gap-6 px-10 py-3 bg-primary text-white text-[11px] font-black uppercase tracking-widest rounded-[1.5rem] mb-12 shadow-[0_0_50px_rgba(225,29,72,0.6)] backdrop-blur-3xl w-fit not-italic"
                    >
                      Now Accepting Bookings
                    </motion.div>
                    <h3 className="text-5xl md:text-8xl font-black text-white leading-none uppercase italic heading-serif tracking-tighter">
                      CAMPUS<br /><span className="text-secondary text-glow-purple">VENUES.</span>
                    </h3>
                  </div>
                </div>
              </motion.div>
            </section>
          </div>
        </div>
      </main>

      {/* Floating Status Indicator */}
      <div className="fixed bottom-12 right-12 z-50 flex items-center gap-6 bg-white/[0.03] border border-white/10 backdrop-blur-3xl p-6 rounded-[2rem] shadow-3xl hover:border-primary/50 transition-all group">
        <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 not-italic group-hover:text-white transition-colors">System Online</span>
      </div>

      <Footer />
    </div>
  );
}
