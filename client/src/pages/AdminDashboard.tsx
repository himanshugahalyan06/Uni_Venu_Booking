import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Booking, User, BOOKING_STATUSES, type BookingStatus } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import {
    CheckCircle2,
    XCircle,
    Clock,
    ShieldCheck,
    Users,
    Calendar,
    ChevronRight,
    LayoutGrid,
    Activity,
    TrendingUp,
    PieChart,
    Database,
    AlertCircle,
    GraduationCap,
    School,
    Building,
    Cpu,
    Radio,
    Terminal,
    Fingerprint,
    Zap,
    Box,
    Bell
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
    LineChart,
    Line,
    AreaChart,
    Area
} from "recharts";
import { SEO } from "@/components/SEO";

export default function AdminDashboard() {
    const { toast } = useToast();
    const { user } = useAuth();

    const { data: allBookings, isLoading: bookingsLoading } = useQuery<Booking[]>({
        queryKey: ["/api/bookings"],
    });

    // Filter bookings by HOD's department block if assigned
    const bookings = user?.departmentBlock
        ? allBookings?.filter(b => b.block === user.departmentBlock)
        : allBookings;

    const updateStatus = useMutation({
        mutationFn: async ({ id, status }: { id: number; status: BookingStatus }) => {
            const res = await apiRequest("PATCH", `/api/bookings/${id}/status`, { status });
            return await res.json();
        },
        onSuccess: (data, { status }) => {
            queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
            toast({
                title: "Faculty Notified",
                description: status === 'rejected'
                    ? "The faculty member has been notified that the venue is unavailable."
                    : "The booking status has been updated successfully.",
            });
        },
        onError: (error: Error) => {
            toast({
                title: "Update Failed",
                description: error.message,
                variant: "destructive",
            });
        },
    });

    const stats = [
        { label: "Requests Pending", value: bookings?.filter(b => b.status === 'pending').length || 0, icon: Bell, color: "text-primary", bg: "bg-primary/10" },
        { label: "Approved Events", value: bookings?.filter(b => b.status === 'approved').length || 0, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
        { label: "Total Managed", value: bookings?.length || 0, icon: Database, color: "text-secondary", bg: "bg-secondary/10" },
        { label: "Block Utilization", value: "94%", icon: Activity, color: "text-primary", bg: "bg-primary/10" },
    ];

    const chartData = [
        { name: "MON", count: 12 },
        { name: "TUE", count: 18 },
        { name: "WED", count: 25 },
        { name: "THU", count: 22 },
        { name: "FRI", count: 30 },
        { name: "SAT", count: 8 },
        { name: "SUN", count: 5 },
    ];

    return (
        <div className="min-h-screen bg-background flex flex-col selection:bg-primary/50 relative overflow-hidden bg-grid-modern">
            <SEO title="HOD Portal | UniVenue" description="Department Head portal for reviewing faculty venue requests and managing campus space." />

            <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-40 animate-pulse" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 rounded-full blur-[250px] pointer-events-none opacity-30 animate-pulse" />

            <Navbar />

            <main className="flex-1 pt-44 md:pt-64 pb-44 relative z-10 px-6 md:px-12">
                <div className="venue-grid-container">
                    {/* HOD Portal Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-16 mb-40 relative">
                        <div className="max-w-4xl">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, x: -30 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="inline-flex items-center gap-5 px-8 py-3 bg-white/[0.03] border border-white/10 rounded-2xl text-[11px] font-bold uppercase tracking-widest text-primary mb-14 shadow-3xl backdrop-blur-3xl not-italic"
                            >
                                <ShieldCheck className="w-6 h-6 text-secondary" />
                                Department Head Portal {user?.departmentBlock && `— ${user.departmentBlock} Block`}
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                className="h1-hero text-white mb-14 tracking-tighter uppercase italic leading-[0.85] lg:text-[10rem]"
                            >
                                HOD<br />
                                <span className="text-secondary tracking-tighter not-italic text-glow-purple underline decoration-primary/40 underline-offset-[14px]">PORTAL</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 1 }}
                                className="text-2xl text-white/30 mt-16 font-medium leading-relaxed not-italic border-l-8 border-primary/40 pl-14 underline decoration-white/5 underline-offset-[16px] decoration-4 hover:text-white transition-colors duration-700"
                            >
                                Review venue requests from faculty members in your department.
                                Decisions trigger instant notifications to the respective teachers.
                            </motion.p>
                        </div>

                        <div className="flex flex-col items-end gap-10 text-right bg-black/40 border border-white/10 p-14 rounded-[3rem] backdrop-blur-3xl group shadow-[0_50px_150px_rgba(0,0,0,0.8)]">
                            <div className="text-[11px] font-bold uppercase tracking-widest text-white/10 mb-4 not-italic group-hover:text-primary transition-colors">Block Activity</div>
                            <div className="flex items-center gap-14">
                                <div>
                                    <div className="text-[11px] font-bold text-white/20 uppercase tracking-widest mb-6 not-italic">Weekly High</div>
                                    <div className="text-7xl font-black text-white heading-serif uppercase italic text-glow group-hover:scale-110 transition-transform">94.8%</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-40">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ delay: i * 0.1, duration: 0.8 }}
                                className="venue-grid-card p-14 bg-card border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative group overflow-hidden hover:border-primary/40 transition-all duration-700"
                            >
                                <div className={`w-20 h-20 rounded-[1.5rem] ${stat.bg} flex items-center justify-center mb-12 transition-all group-hover:rotate-12 group-hover:scale-110 shadow-3xl ${stat.color}`}>
                                    <stat.icon className="w-10 h-10 group-hover:text-glow transition-all" />
                                </div>
                                <div className="text-[11px] font-black uppercase tracking-[0.6em] text-white/20 mb-6 italic group-hover:text-white/40 transition-colors">{stat.label}</div>
                                <div className="text-6xl font-black text-white tracking-tighter heading-serif italic group-hover:text-glow-purple transition-all">{stat.value}</div>
                                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-primary/20 transition-all duration-1000" />
                            </motion.div>
                        ))}
                    </div>

                    {/* Analytics */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-40">
                        {/* Weekly Load Chart */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1.2 }}
                            className="lg:col-span-8 venue-grid-card p-14 bg-card border border-white/10 shadow-[0_60px_150px_rgba(0,0,0,0.9)] overflow-hidden relative group"
                        >
                            <div className="absolute top-0 right-10 w-96 h-96 bg-primary/5 rounded-full blur-[150px] pointer-events-none group-hover:bg-primary/10 transition-all duration-1000" />
                            <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8 relative z-10">
                                <div className="text-center md:text-left">
                                    <h3 className="text-3xl font-black text-white uppercase tracking-wider not-italic underline decoration-primary/40 underline-offset-[14px] decoration-4 text-glow">Event Frequency</h3>
                                    <p className="text-[11px] font-bold text-white/20 uppercase tracking-widest mt-10 not-italic">Total faculty bookings recorded during academic hours.</p>
                                </div>
                                <div className="flex items-center gap-6 px-8 py-3.5 bg-white/[0.03] border border-white/10 rounded-[1.5rem] text-[11px] font-bold uppercase text-white/40 shadow-inner group/sync not-italic">
                                    <Activity className="w-5 h-5 text-primary animate-pulse group-hover:text-glow transition-all" />
                                    Department Data
                                </div>
                            </div>
                            <div className="h-[40rem] relative z-10">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#E11D48" stopOpacity={0.6} />
                                                <stop offset="95%" stopColor="#E11D48" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="name" stroke="#ffffff10" fontSize={12} tickLine={false} axisLine={false} dy={24} fontStyle="italic" fontWeight="900" />
                                        <YAxis stroke="#ffffff10" fontSize={12} tickLine={false} axisLine={false} dx={-12} fontStyle="italic" fontWeight="900" />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: "#050505",
                                                border: "1px solid #ffffff10",
                                                borderRadius: "1.5rem",
                                                boxShadow: "0 40px 100px rgba(0,0,0,1)",
                                                fontSize: "11px",
                                                fontWeight: "900",
                                                textTransform: "uppercase",
                                                fontStyle: "italic",
                                                padding: "20px"
                                            }}
                                            itemStyle={{ color: "#E11D48" }}
                                            cursor={{ stroke: '#E11D4840', strokeWidth: 3 }}
                                        />
                                        <Area type="monotone" dataKey="count" stroke="#E11D48" strokeWidth={5} fillOpacity={1} fill="url(#colorCount)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>

                        {/* System Health */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1.2 }}
                            className="lg:col-span-4 venue-grid-card p-14 bg-card border border-white/10 shadow-[0_50px_120px_rgba(0,0,0,0.8)] overflow-hidden relative group"
                        >
                            <h3 className="text-3xl font-black text-white uppercase tracking-wider mb-16 not-italic underline decoration-secondary/40 underline-offset-[14px] decoration-4 text-glow-purple">Verification Status</h3>
                            <div className="space-y-14 relative z-10">
                                {[
                                    { label: "Faculty Portal", value: 98, color: "bg-emerald-500 shadow-emerald-500/40" },
                                    { label: "Phone Notifications", value: 95, color: "bg-primary shadow-primary/40" },
                                    { label: "Block Management", value: 92, color: "bg-amber-500 shadow-amber-500/40" },
                                    { label: "Approval Latency", value: 99, color: "bg-secondary shadow-secondary/40" },
                                ].map((item, i) => (
                                    <div key={i} className="space-y-6 group/item cursor-default">
                                        <div className="flex justify-between items-end">
                                            <span className="text-[11px] font-bold uppercase tracking-widest text-white/20 not-italic group-hover/item:text-white transition-all">{item.label}</span>
                                            <span className="text-sm font-black text-white tracking-widest not-italic group-hover/item:text-glow transition-all">{item.value}%</span>
                                        </div>
                                        <div className="h-2.5 w-full bg-black rounded-full overflow-hidden shadow-inner flex border border-white/[0.03]">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${item.value}%` }}
                                                className={`h-full ${item.color} shadow-lg rounded-full relative group-hover/item:brightness-125 transition-all`}
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
                                            </motion.div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-20 pt-16 border-t border-white/[0.05] flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/10 transition-all">
                                    <Activity className="w-7 h-7 animate-pulse" />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white/10 not-italic leading-loose">Communication nodes active</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Pending Requests Table */}
                    <div className="venue-grid-card bg-card border border-white/10 shadow-[0_60px_150px_rgba(0,0,0,0.9)] overflow-hidden mb-44 relative group">
                        <div className="p-16 border-b border-white/[0.05] flex flex-col md:flex-row items-center justify-between bg-white/[0.01] gap-10">
                            <div>
                                <h3 className="text-4xl font-black text-white uppercase tracking-tighter not-italic heading-serif text-glow underline decoration-white/5 underline-offset-[16px]">Faculty Requests</h3>
                                <p className="text-[11px] font-bold text-white/20 uppercase tracking-widest mt-8 not-italic">Review pending venue booking requests from teachers.</p>
                            </div>
                            <div className="flex items-center gap-6 px-10 py-5 bg-primary/10 border border-primary/30 rounded-[2rem] text-[11px] font-bold uppercase tracking-widest text-primary shadow-glow not-italic animate-pulse">
                                <ShieldCheck className="w-6 h-6" /> HOD ACCESS
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-black/80">
                                        <th className="p-12 text-[11px] font-bold uppercase tracking-widest text-white/20 not-italic">Venue</th>
                                        <th className="p-12 text-[11px] font-bold uppercase tracking-widest text-white/20 not-italic">Teacher / Faculty</th>
                                        <th className="p-12 text-[11px] font-bold uppercase tracking-widest text-white/20 not-italic">Date & Time</th>
                                        <th className="p-12 text-[11px] font-bold uppercase tracking-widest text-white/20 not-italic">Status</th>
                                        <th className="p-12 text-[11px] font-bold uppercase tracking-widest text-white/20 not-italic text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.03]">
                                    <AnimatePresence>
                                        {(bookings || []).length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="p-24 text-center text-white/10 font-bold uppercase tracking-widest text-sm not-italic py-40">No pending requests in your block</td>
                                            </tr>
                                        ) : (
                                            (bookings || []).map((booking, i) => (
                                                <motion.tr
                                                    key={booking.id}
                                                    initial={{ opacity: 0, x: -30 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.05 }}
                                                    className="group/row hover:bg-white/[0.02] transition-all duration-700"
                                                >
                                                    <td className="p-12">
                                                        <div className="flex items-center gap-8">
                                                            <div className="w-20 h-20 rounded-3xl bg-black border border-white/10 flex items-center justify-center text-primary shadow-xl group-hover/row:scale-110 group-hover/row:rotate-6 transition-all duration-700">
                                                                <Building className="w-10 h-10 group-hover/row:text-glow transition-all" />
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-black text-white uppercase tracking-wider not-italic underline decoration-white/5 underline-offset-4">{booking.venueName}</div>
                                                                <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-2.5 not-italic">Block {booking.block}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-12">
                                                        <div className="flex flex-col group-hover/row:translate-x-2 transition-transform duration-500">
                                                            <span className="text-sm font-black text-white uppercase tracking-wider not-italic group-hover/row:text-primary transition-all">{booking.userId === 1 ? 'Admin' : `Faculty ID #${booking.userId}`}</span>
                                                            <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-2.5 not-italic">Department Staff</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-12">
                                                        <div className="flex flex-col">
                                                            <span className="text-sm font-black text-white/40 uppercase tracking-wider not-italic mb-2 group-hover/row:text-white transition-all">{booking.date}</span>
                                                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest not-italic">{booking.startTime} - {booking.endTime}</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-12">
                                                        <div className={`inline-flex items-center gap-5 px-6 py-3 rounded-[1.5rem] text-[10px] font-bold uppercase tracking-widest not-italic border ${booking.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.2)]' :
                                                            booking.status === 'pending' ? 'bg-primary/10 text-primary border-primary/30 shadow-[0_0_20px_rgba(225,29,72,0.2)]' :
                                                                'bg-white/[0.03] text-white/20 border-white/10'
                                                            }`}>
                                                            <div className={`w-2.5 h-2.5 rounded-full ${booking.status === 'approved' ? 'bg-emerald-500 animate-pulse' : booking.status === 'pending' ? 'bg-primary' : 'bg-white/10'}`} />
                                                            {booking.status === 'approved' ? 'Approved' : booking.status === 'pending' ? 'Pending' : booking.status === 'cancelled' ? 'Declined' : booking.status}
                                                        </div>
                                                    </td>
                                                    <td className="p-12 text-right">
                                                        <div className="flex items-center justify-end gap-6 relative z-10">
                                                            <button
                                                                onClick={() => updateStatus.mutate({ id: booking.id, status: 'approved' })}
                                                                disabled={booking.status === 'approved' || updateStatus.isPending}
                                                                className="w-16 h-16 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-white/10 hover:text-emerald-500 hover:border-emerald-500/40 hover:-translate-y-2 transition-all disabled:opacity-10 shadow-3xl group/btn"
                                                                title="Approve Request"
                                                            >
                                                                <CheckCircle2 className="w-8 h-8 group-hover/btn:scale-125 transition-transform" />
                                                            </button>
                                                            <button
                                                                onClick={() => updateStatus.mutate({ id: booking.id, status: 'rejected' })}
                                                                disabled={booking.status === 'rejected' || updateStatus.isPending}
                                                                className="w-16 h-16 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-white/10 hover:text-primary hover:border-primary/40 hover:-translate-y-2 transition-all disabled:opacity-10 shadow-3xl group/btn"
                                                                title="Mark as Unavailable / Decline"
                                                            >
                                                                <XCircle className="w-8 h-8 group-hover/btn:scale-125 transition-transform" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            ))
                                        )}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
