import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Venue, Booking, InsertBooking, insertBookingSchema } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
    Users,
    MapPin,
    Calendar,
    Clock,
    CheckCircle2,
    Info,
    Star,
    ShieldCheck,
    ChevronRight,
    ArrowLeft,
    School,
    FlaskConical,
    Presentation,
    Library,
    Award,
    Cpu,
    Radio,
    Fingerprint,
    Zap,
    Box,
    Building2,
    Check
} from "lucide-react";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";

export default function VenueDetail() {
    const { id } = useParams();
    const { user } = useAuth();
    const [, setLocation] = useLocation();
    const { toast } = useToast();
    const [isSuccess, setIsSuccess] = useState(false);

    const { data: venue, isLoading: venueLoading } = useQuery<Venue>({
        queryKey: [`/api/venues/${id}`],
    });

    const { data: bookings, isLoading: bookingsLoading } = useQuery<Booking[]>({
        queryKey: [`/api/venues/${id}/bookings`],
    });

    const bookingForm = useForm<InsertBooking>({
        resolver: zodResolver(insertBookingSchema),
        defaultValues: {
            venueId: id!,
            venueName: "",
            block: "",
            date: new Date().toISOString().split("T")[0],
            startTime: "09:00",
            endTime: "10:00",
            attendees: 1,
            eventName: "",
        },
    });

    // Sync form with venue data when loaded
    useEffect(() => {
        if (venue) {
            bookingForm.setValue("venueName", venue.name);
            bookingForm.setValue("block", venue.block);
        }
    }, [venue, bookingForm]);

    const createBooking = useMutation({
        mutationFn: async (data: InsertBooking) => {
            const res = await apiRequest("POST", "/api/bookings", data);
            return await res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`/api/venues/${id}/bookings`] });
            queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
            setIsSuccess(true);
            confetti({
                particleCount: 250,
                spread: 120,
                origin: { y: 0.6 },
                colors: ["#E11D48", "#9333EA", "#000000"],
            });
            toast({
                title: "Booking Request Sent",
                description: "Your Head of Department has been notified via phone for approval.",
            });
        },
        onError: (error: Error) => {
            toast({
                title: "Booking Failed",
                description: error.message,
                variant: "destructive",
            });
        },
    });

    if (venueLoading) return (
        <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-10">
            <motion.div
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-24 h-24 border-4 border-t-primary border-r-secondary border-b-primary/20 border-l-secondary/20 rounded-[2rem] shadow-[0_0_50px_rgba(225,29,72,0.3)]"
            />
            <span className="text-[12px] font-bold tracking-widest text-white/20 uppercase animate-pulse not-italic">Loading Venue Details...</span>
        </div>
    );

    if (!venue) return (
        <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-8 gap-14">
            <div className="w-48 h-48 bg-white/[0.03] border border-white/5 rounded-full flex items-center justify-center text-white/5 not-italic text-[11px] font-bold uppercase tracking-widest animate-pulse">404</div>
            <h1 className="text-5xl font-black text-white heading-serif uppercase tracking-tighter">Venue Not Found</h1>
            <Link href="/venues">
                <button className="venue-grid-btn venue-grid-btn-primary h-20 px-16 rounded-[1.5rem] text-[11px] font-bold shadow-3xl not-italic tracking-widest">Return to Venues</button>
            </Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-background flex flex-col selection:bg-primary/50 relative overflow-hidden bg-grid-modern">
            <SEO title={`${venue.name} | Venue Details`} description={`View details and book ${venue.name} in ${venue.block} for your university event.`} />

            <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-30 animate-pulse" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 rounded-full blur-[250px] pointer-events-none opacity-20" />

            <Navbar />

            <main className="flex-1 pt-44 md:pt-64 pb-44 relative z-10">
                <div className="venue-grid-container px-6 md:px-12">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <Link href="/venues">
                            <button className="venue-grid-btn venue-grid-btn-outline h-16 px-10 rounded-2xl mb-24 flex items-center gap-6 text-[11px] font-bold uppercase tracking-widest shadow-3xl group not-italic">
                                <ArrowLeft className="w-6 h-6 group-hover:-translate-x-3 transition-transform" /> Back to Venues
                            </button>
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
                        <div className="lg:col-span-7 space-y-32">
                            <div className="space-y-16">
                                <motion.div
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-center gap-6 text-primary text-[11px] font-bold uppercase tracking-widest not-italic"
                                >
                                    <Building2 className="w-7 h-7 text-secondary" />
                                    {venue.block} / Floor {venue.floor || 'G'} / Venue #{venue.id}
                                </motion.div>
                                <motion.h1
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="h1-hero text-white leading-[0.85] uppercase italic lg:text-9xl"
                                >
                                    {venue.name.split(' ').map((word, i) => (
                                        <span key={i} className={i % 2 !== 0 ? "text-secondary not-italic text-glow-purple underline decoration-primary/40 underline-offset-[14px]" : ""}>
                                            {word}{" "}
                                        </span>
                                    ))}
                                </motion.h1>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="flex flex-wrap items-center gap-14"
                                >
                                    <div className="flex items-center gap-5 group cursor-default">
                                        <div className="w-14 h-14 bg-white/[0.03] rounded-2xl border border-white/10 flex items-center justify-center group-hover:bg-primary/20 transition-all">
                                            <Users className="w-7 h-7 text-primary" />
                                        </div>
                                        <span className="text-2xl font-black text-white uppercase tracking-tighter italic">{venue.capacity} Capacity</span>
                                    </div>
                                    <div className="w-px h-10 bg-white/10 hidden md:block" />
                                    <div className="flex items-center gap-5 group cursor-default">
                                        <div className="w-14 h-14 bg-white/[0.03] rounded-2xl border border-white/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                                            <ShieldCheck className="w-7 h-7 text-emerald-500" />
                                        </div>
                                        <span className="text-2xl font-black text-white uppercase tracking-tighter italic">Verified Venue</span>
                                    </div>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6, duration: 1.2 }}
                                className="venue-grid-card h-[40rem] p-4 bg-card border border-white/[0.05] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden relative group"
                            >
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20 mix-blend-overlay z-10" />
                                <img
                                    src={venue.image}
                                    alt={venue.name}
                                    className="w-full h-full object-cover rounded-[2rem] brightness-50 transition-all duration-[2000ms] group-hover:scale-110 group-hover:brightness-75 group-hover:rotate-1"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80 z-20" />
                            </motion.div>

                            <section className="space-y-16">
                                <h3 className="text-5xl font-black text-white uppercase tracking-tighter italic heading-serif text-glow-purple">Description</h3>
                                <p className="text-2xl text-white/30 leading-relaxed not-italic border-l-8 border-primary/40 pl-14 font-medium underline decoration-white/5 underline-offset-[16px] decoration-4 hover:text-white transition-colors cursor-default">
                                    {venue.description}
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-20">
                                    {venue.amenities.map((amenity, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                            className="venue-grid-card p-12 flex items-center gap-10 bg-white/[0.02] border border-white/5 hover:border-primary/40 hover:-translate-y-3 group transition-all duration-500 cursor-default shadow-2xl"
                                        >
                                            <div className="w-20 h-20 rounded-[1.5rem] bg-black border border-white/10 flex items-center justify-center text-primary shadow-2xl group-hover:rotate-12 group-hover:scale-110 transition-all">
                                                <Check className="w-10 h-10" />
                                            </div>
                                            <span className="text-[13px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors not-italic">{amenity}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Booking Sidebar */}
                        <div className="lg:col-span-5 lg:sticky lg:top-64">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                className="venue-grid-card p-14 bg-card border border-white/10 shadow-[0_50px_150px_rgba(0,0,0,0.9)] relative overflow-hidden group/sidebar"
                            >
                                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
                                <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

                                <div className="mb-16 relative z-10">
                                    <h2 className="text-5xl font-black text-white tracking-tighter uppercase mb-4 italic">Book Venue</h2>
                                    <div className="flex items-center gap-5">
                                        <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                                        <span className="text-[11px] font-bold uppercase tracking-widest text-white/30 not-italic">University Reservation System</span>
                                    </div>
                                </div>

                                <AnimatePresence mode="wait">
                                    {isSuccess ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-24 relative z-10"
                                        >
                                            <div className="w-32 h-32 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-12 shadow-[0_0_50px_rgba(16,185,129,0.3)]">
                                                <CheckCircle2 className="w-14 h-14 text-emerald-500" />
                                            </div>
                                            <h3 className="text-3xl font-black text-white uppercase tracking-widest mb-6 not-italic underline decoration-emerald-500/40 underline-offset-[12px] decoration-4 text-glow">Request Sent</h3>
                                            <p className="text-white/20 text-[11px] font-bold uppercase tracking-widest mb-16 leading-loose not-italic underline decoration-white/5">Your request has trigger a notification to the HOD for approval.</p>
                                            <button
                                                onClick={() => setLocation("/my-bookings")}
                                                className="venue-grid-btn venue-grid-btn-primary w-full h-20 rounded-[2rem] text-[11px] font-bold shadow-3xl not-italic tracking-widest"
                                            >
                                                View My Bookings
                                            </button>
                                        </motion.div>
                                    ) : user ? (
                                        <Form {...bookingForm} key="booking-form">
                                            <form onSubmit={bookingForm.handleSubmit((d) => createBooking.mutate(d))} className="space-y-12 relative z-10">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                                    <FormField
                                                        control={bookingForm.control}
                                                        name="date"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="text-[11px] font-bold uppercase tracking-widest text-white/20 ml-4 mb-4 block not-italic">Select Date</FormLabel>
                                                                <FormControl>
                                                                    <div className="relative group/input">
                                                                        <Calendar className="absolute left-8 top-1/2 -translate-y-1/2 w-6 h-6 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                                        <Input type="date" {...field} className="h-20 bg-black/60 border border-white/5 pl-20 pr-8 focus:border-primary/50 text-[11px] font-bold uppercase tracking-widest text-white rounded-[1.5rem] shadow-inner transition-all not-italic" />
                                                                    </div>
                                                                </FormControl>
                                                                <FormMessage className="ml-4" />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={bookingForm.control}
                                                        name="attendees"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="text-[11px] font-bold uppercase tracking-widest text-white/20 ml-4 mb-4 block not-italic">Attendees</FormLabel>
                                                                <FormControl>
                                                                    <div className="relative group/input">
                                                                        <Users className="absolute left-8 top-1/2 -translate-y-1/2 w-6 h-6 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                                        <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} className="h-20 bg-black/60 border border-white/5 pl-20 pr-8 focus:border-primary/50 text-[11px] font-bold uppercase tracking-widest text-white rounded-[1.5rem] shadow-inner transition-all not-italic" />
                                                                    </div>
                                                                </FormControl>
                                                                <FormMessage className="ml-4" />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                                    <FormField
                                                        control={bookingForm.control}
                                                        name="startTime"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="text-[11px] font-bold uppercase tracking-widest text-white/20 ml-4 mb-4 block not-italic">Start Time</FormLabel>
                                                                <FormControl>
                                                                    <div className="relative group/input">
                                                                        <Clock className="absolute left-8 top-1/2 -translate-y-1/2 w-6 h-6 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                                        <Input type="time" {...field} className="h-20 bg-black/60 border border-white/5 pl-20 pr-8 focus:border-primary/50 text-[11px] font-bold text-white rounded-[1.5rem] shadow-inner transition-all not-italic" />
                                                                    </div>
                                                                </FormControl>
                                                                <FormMessage className="ml-4" />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={bookingForm.control}
                                                        name="endTime"
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel className="text-[11px] font-bold uppercase tracking-widest text-white/20 ml-4 mb-4 block not-italic">End Time</FormLabel>
                                                                <FormControl>
                                                                    <div className="relative group/input">
                                                                        <Clock className="absolute left-8 top-1/2 -translate-y-1/2 w-6 h-6 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                                        <Input type="time" {...field} className="h-20 bg-black/60 border border-white/5 pl-20 pr-8 focus:border-primary/50 text-[11px] font-bold text-white rounded-[1.5rem] shadow-inner transition-all not-italic" />
                                                                    </div>
                                                                </FormControl>
                                                                <FormMessage className="ml-4" />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>

                                                <FormField
                                                    control={bookingForm.control}
                                                    name="eventName"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel className="text-[11px] font-bold uppercase tracking-widest text-white/20 ml-4 mb-4 block not-italic">Event Title & Purpose</FormLabel>
                                                            <FormControl>
                                                                <div className="relative group/input">
                                                                    <Box className="absolute left-8 top-10 w-6 h-6 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                                    <textarea
                                                                        {...field}
                                                                        placeholder="Briefly describe the purpose of your event..."
                                                                        className="w-full min-h-[14rem] bg-black/60 border border-white/5 pl-20 pr-10 pt-10 text-[11px] font-bold uppercase tracking-widest text-white rounded-[2rem] focus:border-primary/50 focus:ring-0 shadow-inner transition-all resize-none placeholder:text-white/5 not-italic"
                                                                    />
                                                                </div>
                                                            </FormControl>
                                                            <FormMessage className="ml-4" />
                                                        </FormItem>
                                                    )}
                                                />

                                                <button
                                                    type="submit"
                                                    disabled={createBooking.isPending}
                                                    className="venue-grid-btn venue-grid-btn-primary w-full h-24 rounded-[2rem] group overflow-hidden relative shadow-[0_20px_60px_rgba(225,29,72,0.4)] text-[12px] font-bold not-italic tracking-widest"
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                                    {createBooking.isPending ? "Processing..." : "Notify HOD & Book"}
                                                    <ChevronRight className="w-7 h-7 ml-6 group-hover:translate-x-5 transition-transform duration-500" />
                                                </button>
                                            </form>
                                        </Form>
                                    ) : (
                                        <div key="login-required" className="text-center py-28 relative z-10">
                                            <div className="w-32 h-32 bg-white/[0.03] rounded-[2.5rem] flex items-center justify-center mx-auto mb-14 shadow-3xl hover:border-primary/40 transition-all cursor-not-allowed group">
                                                <Fingerprint className="w-16 h-16 text-white/5 group-hover:text-primary/20 transition-all" />
                                            </div>
                                            <h3 className="text-3xl font-black text-white uppercase tracking-widest mb-6 not-italic text-glow">Sign In Required</h3>
                                            <p className="text-white/20 text-[11px] font-bold uppercase tracking-widest mb-16 leading-loose not-italic underline decoration-white/5">Please log in as a Faculty Member to book this campus venue.</p>
                                            <Link href="/auth">
                                                <button className="venue-grid-btn venue-grid-btn-primary w-full h-24 rounded-[2rem] text-[11px] font-bold shadow-3xl not-italic tracking-widest">Login / Sign Up</button>
                                            </Link>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
