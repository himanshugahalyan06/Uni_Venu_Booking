import { Building2, Github, Twitter, Linkedin, Mail, ShieldCheck, Zap, LayoutGrid, Globe, Shield, Activity, School, GraduationCap, Radio, Cpu, Fingerprint, Terminal } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/[0.03] py-40 relative overflow-hidden bg-grid-modern">
      {/* Quantum Glow Aura */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none opacity-30 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none opacity-20 animate-pulse" />

      <div className="venue-grid-container px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-24 lg:gap-40">
          {/* Brand & Mission */}
          <div className="md:col-span-12 lg:col-span-5">
            <Link href="/" className="flex items-center gap-8 group mb-14 cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white rounded-[1.5rem] shadow-[0_0_40px_rgba(225,29,72,0.4)] transition-all group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-[0_0_60px_rgba(225,29,72,0.6)]">
                <GraduationCap className="w-10 h-10" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-4xl tracking-tighter text-white uppercase leading-none heading-serif italic">
                  CAMPUS<span className="text-secondary text-glow-purple">GRID_</span>
                </span>
                <span className="text-[11px] text-white/20 font-black tracking-[0.8em] uppercase mt-3 italic">
                  Quantum Node Network
                </span>
              </div>
            </Link>
            <p className="text-2xl text-white/30 font-medium leading-[1.6] max-w-xl mb-16 text-balance italic border-l-8 border-primary/40 pl-14 underline decoration-white/5 underline-offset-[16px] decoration-4 hover:text-white transition-colors duration-700">
              Synchronizing high-fidelity university infrastructure within the sovereign digital matrix.
              The definitive gateway for prestigious academic node allocation.
            </p>
            <div className="flex gap-8">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <button key={i} className="w-16 h-16 rounded-3xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/20 hover:text-primary hover:border-primary/50 transition-all hover:-translate-y-3 hover:bg-white/[0.05] shadow-3xl group">
                  <Icon className="w-7 h-7 group-hover:scale-125 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Tracks */}
          <div className="md:col-span-6 lg:col-span-3">
            <h4 className="text-[11px] font-black uppercase tracking-[0.8em] text-primary mb-16 flex items-center gap-5 italic underline underline-offset-[12px] decoration-primary/30">
              MATRIX_LINKS
            </h4>
            <ul className="space-y-10">
              {[
                { label: 'Quantum Home', href: '/' },
                { label: 'Node Matrix', href: '/venues' },
                { label: 'Temporal Hub', href: '/my-bookings' },
                { label: 'Identity Node', href: '/profile' }
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-[12px] font-black uppercase tracking-[0.4em] text-white/30 hover:text-white transition-all flex items-center gap-6 group italic">
                    <div className="w-3 h-3 rounded-full border border-white/20 group-hover:bg-primary group-hover:border-primary transition-all group-hover:scale-150 shadow-glow shadow-primary/40 group-hover:shadow-[0_0_20px_rgba(225,29,72,0.8)]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sovereign Operational Status */}
          <div className="md:col-span-6 lg:col-span-4">
            <h4 className="text-[11px] font-black uppercase tracking-[0.8em] text-primary mb-16 italic underline underline-offset-[12px] decoration-primary/30">QUANTUM_ANALYTICS</h4>
            <div className="venue-grid-card p-12 bg-black/60 border border-white/10 relative shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] pointer-events-none group-hover:bg-primary/20 transition-all duration-1000" />
              <div className="space-y-8 relative z-10">
                <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.4em] italic">
                  <span className="text-white/20 flex items-center gap-4"><Radio className="w-5 h-5" /> SYNC_LINK</span>
                  <span className="text-emerald-500 flex items-center gap-4 group-hover:text-glow">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
                    STABLE
                  </span>
                </div>
                <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.4em] italic pt-4 border-t border-white/[0.03]">
                  <span className="text-white/20 flex items-center gap-4"><Cpu className="w-5 h-5" /> NODE_LOAD</span>
                  <span className="text-primary text-glow">92.4%_CAP</span>
                </div>
                <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-[0.4em] italic pt-8 border-t border-white/[0.03]">
                  <span className="text-white/20 flex items-center gap-4"><ShieldCheck className="w-5 h-5 text-secondary" /> INTEGRITY</span>
                  <span className="text-white/40">AES_256_LTD</span>
                </div>
              </div>
            </div>
            <div className="mt-20 space-y-6">
              <p className="text-[11px] font-black text-white/10 uppercase tracking-[0.6em] leading-loose italic underline decoration-white/5 underline-offset-8">
                © {currentYear} SOVEREIGN CAMPUS MATRIX HUB.
              </p>
              <div className="flex items-center gap-4 text-[10px] font-black tracking-[0.6em] text-white/5 uppercase italic">
                <Terminal className="w-4 h-4" /> QUANTUM_INFRASTRUCTURE_PROTOCOL
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
