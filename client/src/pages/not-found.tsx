import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Home, ArrowLeft, Radio, Cpu, Terminal, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col selection:bg-primary/50 relative overflow-hidden bg-grid-modern italic">
      <SEO title="Sovereign Anomaly | 404" description="The destination node you are attempting to access is not discovered within the Sovereign Matrix." />

      {/* Cyber Aura Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-40 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 rounded-full blur-[250px] pointer-events-none opacity-30 animate-pulse" />

      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-44 md:pt-64 pb-32 relative z-10 px-6">
        <div className="text-center max-w-6xl w-full relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-5 mb-14 px-8 py-3 bg-white/[0.03] border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-[0.7em] text-primary shadow-3xl backdrop-blur-3xl italic"
          >
            <Radio className="w-5 h-5 text-secondary animate-ping" />
            SOVEREIGN_ANOMALY // ERR_404
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="h1-hero text-white mb-14 leading-[0.85] uppercase italic lg:text-[10rem] tracking-tighter"
          >
            DESTINATION <br />
            <span className="text-secondary text-glow-purple not-italic underline decoration-primary/40 underline-offset-[14px]">MATRIX_DISCONNECTED_</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl md:text-3xl text-white/40 font-medium leading-relaxed border-l-8 border-primary/40 pl-14 mx-auto inline-block text-left bg-black/60 p-16 rounded-r-[3rem] mb-20 relative shadow-[0_50px_150px_rgba(0,0,0,0.9)] max-w-4xl italic"
          >
            The destination node you are attempting to access does not exist within the current Sovereign Matrix coordinates.
            Your link has led you to the edge of the known university grid horizons.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-10 justify-center items-center"
          >
            <Link href="/">
              <button className="venue-grid-btn venue-grid-btn-primary h-24 px-16 rounded-[2rem] text-sm font-black shadow-[0_0_80px_rgba(225,29,72,0.4)] group overflow-hidden relative italic tracking-[0.4em]">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10 flex items-center">
                  <Home className="w-6 h-6 mr-6" /> RE-ENTER CALIBRATION
                </span>
              </button>
            </Link>
            <Link href="/venues">
              <button className="h-24 px-16 bg-white/[0.03] border border-white/10 text-white/50 text-[11px] font-black uppercase tracking-[0.6em] rounded-[2rem] hover:bg-white/[0.05] hover:text-white transition-all shadow-3xl flex items-center gap-6 italic group">
                <ArrowLeft className="w-6 h-6 group-hover:-translate-x-4 transition-transform duration-500" /> NODE_LIST_RETURN
              </button>
            </Link>
          </motion.div>

          <div className="mt-32 flex items-center justify-center gap-8 text-[11px] font-black tracking-[0.8em] text-white/10 uppercase italic">
            <Terminal className="w-5 h-5 shadow-3xl" /> UNIT_SIGNAL_LOST
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
