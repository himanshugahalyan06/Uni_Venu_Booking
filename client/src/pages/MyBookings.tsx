import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useBookings, useCancelBooking, type Booking } from "@/hooks/use-bookings";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar,
    Clock,
    MapPin,
    XCircle,
    CheckCircle2,
    Clock3,
    Building2,
    ShieldAlert,
    ArrowRight,
    Zap,
    Activity,
    Loader2,
    School,
    GraduationCap,
    Info,
    Radio,
    Cpu,
    Fingerprint,
    Terminal,
    Box,
    Link as LinkIcon
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";

export default function MyBookings() {
    const { data: bookings = [], isLoading } = useBookings();
    const cancelMutation = useCancelBooking();
    const [filter, setFilter] = useState<string>("all");
    const { toast } = useToast();

    const filteredBookings =
        filter === "all"
            ? bookings
            : bookings.filter((b: Booking) => b.status === filter);

    const handleCancel = async (id: number) => {
        try {
            await cancelMutation.mutateAsync(id);
            toast({
                title: "NODE_DETACHMENT_COMPLETE",
                description: "The academic node allocation has been purged from the matrix.",
            });
        } catch {
            toast({
                title: "DETACHMENT_FAILURE",
                description: "Unable to process node detachment protocol at this time.",
                variant: "destructive",
            });
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "approved":
                return (
                    <div className="flex items-center gap-4 px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        <CheckCircle2 className="w-5 h-5 group-hover:text-glow transition-all" /> ALLOCATED
                    </div>
                );
            case "pending":
                return (
                    <div className="flex items-center gap-4 px-6 py-3 bg-primary/10 border border-primary/30 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] text-primary animate-pulse shadow-[0_0_20px_rgba(225,29,72,0.2)]">
                        <Radio className="w-5 h-5" /> SYNCING_...
                    </div>
                );
            case "rejected":
            case "cancelled":
                return (
                    <div className="flex items-center gap-4 px-6 py-3 bg-white/[0.03] border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] text-white/20 italic">
                        <XCircle className="w-5 h-5 opacity-40" /> {status.toUpperCase()}
                    </div>
                );
            default:
                return (
                    <div className="px-6 py-3 bg-white/[0.02] border border-white/5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] text-white/40 italic">{status}</div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col selection:bg-primary/50 relative overflow-hidden bg-grid-modern italic">
            <SEO title="Temporal Hub | Campus Matrix" description="Synchronize your personal academic node allocations and research schedules within the Sovereign Matrix." />

            <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-30 animate-pulse" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 rounded-full blur-[250px] pointer-events-none opacity-20" />

            <Navbar />

            <main className="flex-1 pt-44 md:pt-64 pb-44 relative z-10">
                <div className="venue-grid-container px-6 md:px-12">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-40 gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="inline-flex items-center gap-5 mb-14 px-8 py-3 bg-white/[0.03] border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-[0.7em] text-primary shadow-3xl backdrop-blur-3xl italic">
                                <Terminal className="w-6 h-6 text-secondary animate-pulse" />
                                TEMPORAL_MATRIX_LOCK
                            </div>
                            <h1 className="h1-hero text-white mb-14 tracking-tighter uppercase italic leading-[0.85] lg:text-[9rem]">
                                TEMPORAL <span className="text-secondary tracking-tighter not-italic text-glow-purple underline decoration-primary/40 underline-offset-[14px]">HUB_</span>
                            </h1>
                            <p className="text-xl md:text-3xl text-white/30 font-medium leading-relaxed max-w-4xl italic border-l-8 border-primary/40 pl-14 underline decoration-white/5 underline-offset-[16px] decoration-4 leading-relaxed hover:text-white transition-colors duration-700">
                                Global synchronization status for your sovereign node allocations.
                                Tracking active research links within the University Infrastructure.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-4 p-4 bg-black/60 border border-white/10 rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] backdrop-blur-3xl"
                        >
                            {["all", "pending", "approved"].map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    className={`px-12 py-5 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.4em] transition-all italic border ${filter === f
                                        ? "bg-gradient-to-br from-primary to-secondary border-primary/40 text-white shadow-[0_0_40px_rgba(225,29,72,0.4)] scale-105"
                                        : "text-white/30 border-transparent hover:text-white hover:bg-white/[0.05]"
                                        }`}
                                >
                                    {f.toUpperCase()}
                                </button>
                            ))}
                        </motion.div>
                    </div>

                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-64 gap-12">
                            <motion.div
                                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-24 h-24 border-4 border-t-primary border-r-secondary border-b-primary/20 border-l-secondary/20 rounded-[2rem] shadow-[0_0_50px_rgba(225,29,72,0.3)]"
                            />
                            <span className="text-[12px] font-black tracking-[1em] text-white/20 uppercase animate-pulse italic">Synchronizing Academic Matrix...</span>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
                            {/* Analytics Hub */}
                            <div className="lg:col-span-3">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-14 venue-grid-card bg-card border border-white/10 lg:sticky lg:top-64 overflow-hidden group shadow-[0_50px_150px_rgba(0,0,0,0.9)]"
                                >
                                    <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-primary/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-primary/20 transition-all duration-1000" />
                                    <h3 className="text-[11px] font-black text-primary tracking-[0.8em] mb-16 uppercase italic underline underline-offset-[12px] decoration-primary/30">TELEMETRY_</h3>
                                    <div className="space-y-20 relative z-10">
                                        <div className="flex flex-col gap-6">
                                            <span className="text-[11px] text-white/20 uppercase font-black tracking-[0.4em] italic flex items-center gap-4"><Activity className="w-5 h-5" /> ACTIVE_NODES</span>
                                            <div className="flex items-end gap-5 font-black text-8xl italic text-white leading-none tracking-tighter heading-serif group-hover:scale-110 transition-transform origin-left">
                                                {bookings.filter((b) => b.status === "approved").length.toString().padStart(2, '0')}
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-6 pt-12 border-t border-white/[0.05]">
                                            <span className="text-[11px] text-white/20 uppercase font-black tracking-[0.4em] italic flex items-center gap-4"><Radio className="w-5 h-5 group-hover:animate-ping" /> SYNC_QUEUE</span>
                                            <div className="flex items-end gap-5 font-black text-8xl italic text-white/10 leading-none tracking-tighter heading-serif group-hover:text-primary/20 transition-all">
                                                {bookings.filter((b) => b.status === "pending").length.toString().padStart(2, '0')}
                                            </div>
                                        </div>
                                        <div className="pt-12 flex items-center gap-5 text-[11px] font-black text-white/20 uppercase tracking-[0.6em] italic leading-none">
                                            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
                                            LINK_OPTIMIZED
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Node Sequence List */}
                            <div className="lg:col-span-9 space-y-16">
                                <AnimatePresence mode="popLayout">
                                    {filteredBookings.length > 0 ? (
                                        filteredBookings.map((booking: Booking, idx: number) => (
                                            <motion.div
                                                key={booking.id}
                                                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
                                                transition={{ duration: 1, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                                className="venue-grid-card p-12 md:p-16 bg-card border border-white/5 group hover:border-primary/40 hover:bg-black/60 transition-all duration-1000 relative overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.8)]"
                                            >
                                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                                                <div className="flex flex-col xl:flex-row gap-16 xl:gap-24 items-start xl:items-center relative z-10">
                                                    {/* Node Identity Container */}
                                                    <div className="flex items-center gap-12 min-w-0 xl:min-w-[450px] xl:border-r border-white/5 xl:pr-20">
                                                        <div className="w-32 h-32 rounded-[2.5rem] bg-black border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_0_60px_rgba(225,29,72,0.5)] transition-all duration-[1500ms] group-hover:rotate-12 group-hover:scale-110">
                                                            <Building2 className="w-14 h-14 group-hover:scale-125 transition-transform duration-700" />
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <h3 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 uppercase group-hover:text-primary transition-all truncate italic text-white heading-serif leading-tight">
                                                                {booking.venueName}
                                                            </h3>
                                                            <div className="flex items-center gap-6 text-[11px] font-black text-white/30 uppercase tracking-[0.6em] italic group-hover:text-white/60 transition-colors">
                                                                <MapPin className="w-6 h-6 text-secondary animate-pulse" /> {booking.block} / UNIT_{booking.venueId}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Matrix Telemetry Data */}
                                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 w-full">
                                                        <div className="space-y-6">
                                                            <span className="text-[10px] uppercase font-black tracking-[0.6em] text-primary/40 block underline underline-offset-[12px] decoration-primary/30 mb-8 italic">PROJECT_SCOPE_</span>
                                                            <p className="font-black text-2xl uppercase text-white tracking-tighter group-hover:text-glow transition-all heading-serif leading-[1.3] italic">{booking.eventName}</p>
                                                        </div>
                                                        <div className="space-y-6">
                                                            <span className="text-[10px] uppercase font-black tracking-[0.6em] text-primary/40 block underline underline-offset-[12px] decoration-primary/30 mb-8 italic">TEMPORAL_LOCK_</span>
                                                            <div className="space-y-6">
                                                                <div className="flex items-center gap-5 text-sm font-black text-white italic tracking-[0.3em] uppercase group-hover:scale-105 transition-transform origin-left">
                                                                    <Calendar className="w-6 h-6 text-secondary" /> {booking.date}
                                                                </div>
                                                                <div className="flex items-center gap-5 text-[11px] font-black text-white/20 uppercase tracking-[0.4em] border-l-4 border-white/5 pl-8 italic group-hover:text-white transition-colors duration-700">
                                                                    <Clock className="w-5 h-5 text-primary/40" /> {booking.startTime} - {booking.endTime}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="space-y-6">
                                                            <span className="text-[10px] uppercase font-black tracking-[0.6em] text-primary/40 block underline underline-offset-[12px] decoration-primary/30 mb-8 italic">SYNC_SIGNAL_</span>
                                                            {getStatusBadge(booking.status)}
                                                        </div>
                                                    </div>

                                                    {/* System Protocol Actions */}
                                                    <div className="flex items-center gap-8 w-full xl:w-auto mt-16 xl:mt-0 pt-16 xl:pt-0 border-t xl:border-t-0 xl:border-l border-white/[0.05] xl:pl-20">
                                                        {booking.status === "pending" && (
                                                            <button
                                                                onClick={() => handleCancel(booking.id)}
                                                                disabled={cancelMutation.isPending}
                                                                className="flex-1 xl:flex-none h-20 px-12 bg-white/[0.02] border border-white/10 text-rose-500 text-[11px] font-black uppercase tracking-[0.6em] rounded-[1.5rem] hover:bg-rose-500 hover:text-white transition-all duration-500 disabled:opacity-50 active:scale-95 shadow-3xl hover:shadow-[0_0_60px_rgba(244,63,94,0.4)] italic"
                                                            >
                                                                {cancelMutation.isPending ? "DETACHING..." : "DETACH_LINK"}
                                                            </button>
                                                        )}
                                                        <Link href={`/venues/${booking.venueId}`}>
                                                            <button className="w-20 h-20 rounded-[1.5rem] bg-white/[0.03] border border-white/10 flex items-center justify-center text-primary hover:bg-primary/20 hover:text-white hover:border-primary/50 hover:shadow-[0_0_50px_rgba(225,29,72,0.4)] transition-all duration-700 active:scale-90 group/btn shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                                                                <LinkIcon className="w-8 h-8 group-hover/btn:rotate-45 group-hover/btn:scale-125 transition-transform duration-700" />
                                                            </button>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))
                                    ) : (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-64 rounded-[4rem] bg-black/40 border-4 border-dashed border-white/[0.03] relative overflow-hidden shadow-inner flex flex-col items-center"
                                        >
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px] pointer-events-none" />
                                            <div className="w-40 h-40 bg-white/[0.02] rounded-full flex items-center justify-center mb-16 shadow-3xl border border-white/5 group hover:border-primary/40 transition-all duration-1000 rotate-12">
                                                <ShieldAlert className="w-20 h-20 text-white/5 group-hover:text-primary/20 transition-all duration-1000 group-hover:scale-125" />
                                            </div>
                                            <h2 className="text-5xl md:text-7xl font-black mb-14 uppercase text-white italic tracking-tighter heading-serif underline underline-offset-[24px] decoration-white/5 text-glow-purple">NO_SIGNAL_FOUND_</h2>
                                            <p className="text-white/20 mb-24 max-w-3xl mx-auto font-medium text-2xl md:text-3xl leading-relaxed italic border-l-8 border-white/5 pl-14 underline decoration-white/5 underline-offset-[16px]">
                                                No active academic node links detected within your sovereign temporal telemetry workspace.
                                            </p>
                                            <Link href="/venues">
                                                <button className="venue-grid-btn venue-grid-btn-primary h-24 px-20 rounded-[2rem] text-[12px] font-black uppercase tracking-[0.8em] shadow-[0_30px_100px_rgba(225,29,72,0.4)] group overflow-hidden relative italic">
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1500ms]" />
                                                    INIT_CAMPUS_EXPLORE <Zap className="w-7 h-7 ml-8 fill-current group-hover:scale-150 transition-transform" />
                                                </button>
                                            </Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
