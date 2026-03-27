import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Home, ArrowLeft, Terminal, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col selection:bg-primary/50 relative overflow-hidden bg-grid-modern">
      <SEO title="Page Not Found | UniVenue" description="The page you are looking for does not exist within the university venue portal." />

      {/* Decorative Aura Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-40 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 rounded-full blur-[250px] pointer-events-none opacity-30 animate-pulse" />

      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-44 md:pt-64 pb-32 relative z-10 px-6">
        <div className="text-center max-w-6xl w-full relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-5 mb-14 px-8 py-3 bg-white/[0.03] border border-white/10 rounded-2xl text-[11px] font-bold uppercase tracking-widest text-primary shadow-3xl backdrop-blur-3xl not-italic"
          >
            <AlertCircle className="w-5 h-5 text-secondary" />
            Error 404 // Page Not Found
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="h1-hero text-white mb-14 leading-[0.85] uppercase italic lg:text-[10rem] tracking-tighter"
          >
            NOT <br />
            <span className="text-secondary text-glow-purple not-italic underline decoration-primary/40 underline-offset-[14px]">FOUND</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl md:text-3xl text-white/40 font-medium leading-relaxed border-l-8 border-primary/40 pl-14 mx-auto inline-block text-left bg-black/60 p-16 rounded-r-[3rem] mb-20 relative shadow-[0_50px_150px_rgba(0,0,0,0.9)] max-w-4xl not-italic"
          >
            The page you are looking for does not exist within the university venue portal.
            It may have been moved or the link you followed is broken.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-10 justify-center items-center"
          >
            <Link href="/">
              <button className="venue-grid-btn venue-grid-btn-primary h-24 px-16 rounded-[2rem] text-sm font-black shadow-[0_0_80px_rgba(225,29,72,0.4)] group overflow-hidden relative not-italic tracking-widest">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10 flex items-center">
                  <Home className="w-6 h-6 mr-6" /> Return Home
                </span>
              </button>
            </Link>
            <Link href="/venues">
              <button className="h-24 px-16 bg-white/[0.03] border border-white/10 text-white/50 text-[11px] font-bold uppercase tracking-widest rounded-[2rem] hover:bg-white/[0.05] hover:text-white transition-all shadow-3xl flex items-center gap-6 not-italic group">
                <ArrowLeft className="w-6 h-6 group-hover:-translate-x-4 transition-transform duration-500" /> Browse Venues
              </button>
            </Link>
          </motion.div>

          <div className="mt-32 flex items-center justify-center gap-8 text-[11px] font-bold tracking-widest text-white/10 uppercase not-italic">
            System Message: Link broken or inactive
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
