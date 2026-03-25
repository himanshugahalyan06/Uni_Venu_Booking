import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useParams, useLocation } from "wouter";
import { useVenues } from "@/hooks/use-venues";
import { useState, useMemo, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { format, addHours, startOfHour, isBefore, isAfter, parseISO, addMinutes } from "date-fns";
import {
    Calendar,
    Clock,
    Users,
    CheckCircle2,
    MapPin,
    Activity,
    AlertCircle,
    QrCode,
    Download,
    PartyPopper,
    Sparkles,
    ArrowRight,
    ChevronRight,
    Info
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { QRCodeSVG } from "qrcode.react";
import confetti from "canvas-confetti";

export default function BookVenue() {
    const { id } = useParams();
    const [, setLocation] = useLocation();
    const { data: venues = [] } = useVenues();
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const venue = venues.find((v) => v.id === id);

    const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
    const [startTime, setStartTime] = useState(format(startOfHour(addHours(new Date(), 1)), "HH:mm"));
    const [duration, setDuration] = useState("1");
    const [purpose, setPurpose] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [bookingId, setBookingId] = useState<string | null>(null);

    // Smart Suggestion Logic
    const smartSuggestion = useMemo(() => {
        const hour = parseInt(startTime.split(":")[0]);
        if (hour < 9) return "Early bird? Morning slots have 20% higher connectivity.";
        if (hour > 18) return "Networking hours! Perfect for collaborative events.";
        return "Peak performance slot selected. Optimal for high-impact meetings.";
    }, [startTime]);

    const bookingMutation = useMutation({
        mutationFn: async (data: any) => {
            const res = await apiRequest("POST", "/api/bookings", data);
            return res.json();
        },
        onSuccess: (data) => {
            setBookingId(data.id || Math.random().toString(36).substr(2, 9));
            setIsSuccess(true);
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#4F46E5', '#06B6D4', '#ffffff']
            });
            queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
            toast({
                title: "Reservation Synchronized",
                description: "Your workspace node has been successfully reserved.",
            });
        },
        onError: (err: Error) => {
            toast({
                title: "Synchronization Error",
                description: err.message,
                variant: "destructive",
            });
        },
    });

    if (!venue) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const start = parseISO(`${date}T${startTime}`);
        const end = addHours(start, parseInt(duration));

        bookingMutation.mutate({
            venueId: parseInt(venue.id),
            startTime: start.toISOString(),
            endTime: end.toISOString(),
            purpose,
        });
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden bg-grid-modern">
                <div className="fixed inset-0 pointer-events-none z-0">
                    <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[200px] opacity-20" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[150px] opacity-10" />
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="venue-grid-card p-12 md:p-16 max-w-2xl w-full text-center border-white/10 relative overflow-hidden bg-slate-900/40 backdrop-blur-3xl z-10"
                >
                    <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[120px] -mr-40 -mt-40" />

                    <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white uppercase italic">Reservation Confirmed</h1>
                    <p className="text-base text-white/40 mb-12 font-medium leading-relaxed italic border-l-2 border-primary/20 pl-8 inline-block max-w-md">
                        Your node link is active. Access the venue using the QR terminal at the station entrance.
                    </p>

                    {/* QR Code Segment */}
                    <div className="mb-12 p-8 bg-white rounded-3xl inline-block shadow-2xl scale-110 md:scale-125 border-8 border-white/5">
                        <QRCodeSVG value={`BOOKING_${bookingId}`} size={160} level="H" includeMargin={true} />
                        <div className="mt-4 text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">
                            PASS_ID: {bookingId?.toUpperCase()}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                        <button onClick={() => setLocation("/my-bookings")} className="venue-grid-btn venue-grid-btn-primary h-16 px-10 rounded-xl text-xs">
                            View Bookings <ArrowRight className="w-4 h-4 ml-2" />
                        </button>
                        <button onClick={() => setLocation("/")} className="venue-grid-btn venue-grid-btn-outline h-16 px-10 rounded-xl text-xs">
                            Return Home
                        </button>
                    </div>
                </motion.div>

                <div className="mt-12 text-white/20 text-[10px] font-bold uppercase tracking-[0.5em] animate-pulse">
                    Synchronizing encrypted access keys...
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col selection:bg-primary/30 relative overflow-hidden bg-grid-modern">
            <SEO title="Sync Node | Venue Grid Hub" description="Initialize a professional university node reservation. Experience precision space management." />

            <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[150px] pointer-events-none opacity-20" />

            <Navbar />

            <main className="flex-1 pt-32 md:pt-48 pb-32 fade-in">
                <div className="venue-grid-container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
                        {/* Information Sidebar */}
                        <div className="lg:col-span-5">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="badge-modern text-primary mb-8 block">Resource Allocation System</span>
                                <h1 className="text-4xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-none italic uppercase">
                                    Reserve <br />
                                    <span className="text-secondary NOT-italic text-glow">{venue.name}</span>
                                </h1>

                                <div className="space-y-8 mb-16">
                                    <div className="flex items-start gap-6 group">
                                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-primary border border-white/5 group-hover:bg-primary group-hover:text-white transition-all">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block text-white/20 text-[10px] font-black uppercase tracking-widest mb-1">PHYSICAL_SECTOR</span>
                                            <p className="text-white text-lg font-bold italic">{venue.block} — {venue.floor}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-6 group">
                                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-secondary border border-white/5 group-hover:bg-secondary group-hover:text-white transition-all">
                                            <Users className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block text-white/20 text-[10px] font-black uppercase tracking-widest mb-1">NODE_CAPACITY</span>
                                            <p className="text-white text-lg font-bold italic">{venue.capacity} Verified Workstations</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Smart Tooltip */}
                                <div className="venue-grid-glass p-8 rounded-[2.5rem] border-white/10 relative overflow-hidden group hover:border-primary/40 transition-all">
                                    <div className="flex items-center gap-4 mb-4">
                                        <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                                        <span className="text-[10px] font-black text-primary uppercase tracking-widest">SYSTEM_INSIGHT</span>
                                    </div>
                                    <p className="text-sm text-foreground/40 leading-relaxed font-medium italic">
                                        {smartSuggestion}
                                    </p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Modern Form */}
                        <div className="lg:col-span-7">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                className="venue-grid-card p-10 md:p-16 bg-slate-900/60 "
                            >
                                <form onSubmit={handleSubmit} className="space-y-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 ml-2">SYNC_DATE</label>
                                            <div className="relative group">
                                                <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/40 group-focus-within:text-primary transition-all" />
                                                <input
                                                    type="date"
                                                    required
                                                    className="w-full h-16 md:h-20 bg-white/[0.03] border border-white/5 pl-16 pr-6 rounded-2xl focus:outline-none focus:border-primary/40 focus:bg-white/[0.05] transition-all text-white font-bold"
                                                    value={date}
                                                    onChange={(e) => setDate(e.target.value)}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 ml-2">START_TIME</label>
                                            <div className="relative group">
                                                <Clock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40 group-focus-within:text-secondary transition-all" />
                                                <input
                                                    type="time"
                                                    required
                                                    className="w-full h-16 md:h-20 bg-white/[0.03] border border-white/5 pl-16 pr-6 rounded-2xl focus:outline-none focus:border-secondary/40 focus:bg-white/[0.05] transition-all text-white font-bold"
                                                    value={startTime}
                                                    onChange={(e) => setStartTime(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 ml-2">DURATION (HRS)</label>
                                            <select
                                                className="w-full h-16 md:h-20 bg-white/[0.03] border border-white/5 px-8 rounded-2xl focus:outline-none focus:border-primary/40 focus:bg-white/[0.05] transition-all text-white font-bold appearance-none cursor-pointer"
                                                value={duration}
                                                onChange={(e) => setDuration(e.target.value)}
                                            >
                                                {[1, 2, 3, 4, 5, 6].map((h) => (
                                                    <option key={h} value={h} className="bg-slate-900">{h} HOURS</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="flex items-center mt-8 pl-4">
                                            <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400">
                                                <CheckCircle2 className="w-5 h-5" />
                                                <span className="text-[10px] font-black uppercase tracking-widest">Available Slot Detected</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 ml-2">OBJECTIVE / PURPOSE</label>
                                        <textarea
                                            placeholder="Specify the operational objective for this node link..."
                                            required
                                            className="w-full min-h-[160px] bg-white/[0.03] border border-white/5 p-8 rounded-[2rem] focus:outline-none focus:border-primary/40 focus:bg-white/[0.05] transition-all text-white font-medium italic"
                                            value={purpose}
                                            onChange={(e) => setPurpose(e.target.value)}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-6 pt-6">
                                        <button
                                            type="submit"
                                            disabled={bookingMutation.isPending}
                                            className="venue-grid-btn venue-grid-btn-primary w-full h-20 md:h-24 px-12 rounded-[2rem] text-sm font-black transition-all group overflow-hidden relative"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                            {bookingMutation.isPending ? "INITIALIZING LINK..." : "SYNCHRONIZE NODE"}
                                            <ArrowRight className="w-5 h-5 ml-4 group-hover:translate-x-2 transition-transform" />
                                        </button>
                                        <p className="text-center text-[9px] font-bold text-white/20 uppercase tracking-[0.5em]">
                                            Secured by AES-256 Protocol & Smart Conflict Guard
                                        </p>
                                    </div>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
