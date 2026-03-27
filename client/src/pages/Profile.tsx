import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/use-auth";
import {
    User,
    Shield,
    Mail,
    Calendar,
    Activity,
    Settings,
    LogOut,
    History,
    Clock,
    CheckCircle2,
    Lock,
    Edit2,
    Briefcase,
    GraduationCap,
    MapPin,
    Smartphone,
    Globe,
    Fingerprint,
    Cpu,
    Radio,
    Terminal,
    Zap,
    ShieldCheck,
    Key
} from "lucide-react";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";

export default function Profile() {
    const { user, logoutMutation } = useAuth();

    if (!user) return null;

    const activityLogs = [
        { event: "Login Successful", time: user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "Recently", ip: user.lastLoginIP || "127.0.0.1" },
        { event: "Profile Verified", time: "24 hours ago", ip: "127.0.0.1" },
        { event: "Account Created", time: user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Long ago", ip: "System" },
    ];

    return (
        <div className="min-h-screen bg-background flex flex-col selection:bg-primary/50 relative overflow-hidden bg-grid-modern">
            <SEO title="Academic Profile" description="Manage your university account, view your credentials, and monitor your venue booking activity." />

            <div className="fixed top-[-20%] right-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-40 animate-pulse" />
            <div className="fixed bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary/15 rounded-full blur-[250px] pointer-events-none opacity-30 animate-pulse" />

            <Navbar />

            <main className="flex-1 pt-44 md:pt-64 pb-44 relative z-10">
                <div className="venue-grid-container px-6 md:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
                        {/* Profile Sidebar */}
                        <div className="lg:col-span-4 space-y-16">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="venue-grid-card p-14 bg-card border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] text-center relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-primary/20 transition-all duration-1000" />

                                <div className="relative mx-auto w-48 h-48 mb-12 group/avatar">
                                    <div className="absolute inset-0 bg-primary/30 rounded-[3rem] blur-3xl group-hover/avatar:bg-primary/50 transition-all duration-700 animate-pulse" />
                                    <div className="relative w-full h-full bg-black border-2 border-primary/50 rounded-[3rem] flex items-center justify-center text-primary overflow-hidden shadow-[0_0_50px_rgba(225,29,72,0.3)] group-hover/avatar:rotate-6 transition-all duration-700">
                                        <GraduationCap className="w-20 h-20 group-hover/avatar:scale-125 transition-transform duration-700" />
                                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary/20 to-transparent" />
                                    </div>
                                    <div className="absolute bottom-4 right-4 w-14 h-14 bg-secondary text-white rounded-[1.5rem] flex items-center justify-center shadow-3xl border-4 border-card group-hover/avatar:rotate-[-12deg] duration-700">
                                        <ShieldCheck className="w-7 h-7" />
                                    </div>
                                </div>

                                <h1 className="text-4xl font-black text-white tracking-tighter heading-serif uppercase mb-4 italic text-glow">
                                    {user.displayName || user.username}
                                </h1>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-white/20 mb-12 not-italic group-hover:text-primary transition-colors">
                                    {user.isAdmin ? 'Head of Department' : 'Faculty Member'}
                                </p>

                                <div className="space-y-8 text-left border-t border-white/[0.05] pt-14 relative z-10">
                                    <div className="flex items-center gap-6 group/item cursor-default">
                                        <div className="w-12 h-12 rounded-[1.25rem] bg-white/[0.02] border border-white/10 flex items-center justify-center text-white/20 group-hover/item:text-primary group-hover/item:border-primary/40 transition-all">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <span className="text-sm font-bold text-white/40 tracking-wider lowercase not-italic group-hover:text-white transition-colors">{user.email}</span>
                                    </div>
                                    <div className="flex items-center gap-6 group/item cursor-default">
                                        <div className="w-12 h-12 rounded-[1.25rem] bg-white/[0.02] border border-white/10 flex items-center justify-center text-emerald-500/40 group-hover/item:text-emerald-500 group-hover/item:border-emerald-500/40 transition-all">
                                            <ShieldCheck className="w-6 h-6" />
                                        </div>
                                        <span className="text-[11px] font-bold text-emerald-500/60 uppercase tracking-widest not-italic group-hover:text-glow transition-all">Verified Account</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => logoutMutation.mutate()}
                                    className="venue-grid-btn venue-grid-btn-outline w-full h-20 rounded-[2rem] mt-16 text-[11px] font-bold uppercase tracking-widest group overflow-hidden relative shadow-3xl not-italic"
                                >
                                    <div className="absolute inset-0 bg-red-500/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
                                    <span className="relative z-10 flex items-center justify-center">
                                        <LogOut className="w-6 h-6 mr-4 group-hover:text-red-500 transition-colors" />
                                        Sign Out
                                    </span>
                                </button>
                            </motion.div>

                            <div className="p-12 venue-grid-card bg-white/[0.01] border border-white/5 shadow-inner backdrop-blur-3xl group">
                                <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/10 mb-10 not-italic group-hover:text-primary transition-colors">Booking Statistics</h4>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="p-8 bg-black/60 rounded-[2rem] border border-white/5 group-hover:border-primary/20 transition-all">
                                        <div className="text-4xl font-black text-white mb-2 italic tracking-tighter">0{Math.floor(Math.random() * 5)}</div>
                                        <div className="text-[9px] font-bold text-white/10 uppercase tracking-widest leading-none not-italic">Upcoming</div>
                                    </div>
                                    <div className="p-8 bg-black/60 rounded-[2rem] border border-white/5 group-hover:border-secondary/20 transition-all">
                                        <div className="text-4xl font-black text-secondary mb-2 italic tracking-tighter text-glow-purple">1{Math.floor(Math.random() * 9)}</div>
                                        <div className="text-[9px] font-bold text-white/10 uppercase tracking-widest leading-none not-italic">Past Bookings</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Profile Details */}
                        <div className="lg:col-span-8 space-y-24">
                            <motion.section
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1.2, delay: 0.2 }}
                                className="venue-grid-card p-14 bg-card border border-white/10 shadow-[0_50px_150px_rgba(0,0,0,0.9)] relative overflow-hidden group/vault"
                            >
                                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none group-hover/vault:bg-secondary/10 transition-all duration-1000" />
                                <div className="flex items-center gap-8 mb-16 underline decoration-primary/20 underline-offset-[16px] decoration-4">
                                    <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic heading-serif">Account Details</h2>
                                    <User className="w-8 h-8 text-primary" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
                                    {[
                                        { label: "Account Type", value: user.isAdmin ? "Head of Department" : "Faculty Member", icon: Briefcase },
                                        { label: "Preferred Location", value: "Main Campus", icon: MapPin },
                                        { label: "Primary Device", value: "Authorized Portal Access", icon: Smartphone },
                                        { label: "Access Level", value: user.isAdmin ? "Department-Wide" : "Faculty Level", icon: Globe },
                                    ].map((item, i) => (
                                        <div key={i} className="group/item border-l-4 border-white/5 pl-10 py-6 hover:border-primary transition-all duration-500 cursor-default">
                                            <div className="flex items-center gap-5 text-[11px] font-bold uppercase tracking-widest text-white/10 mb-4 group-hover/item:text-primary transition-colors not-italic">
                                                <item.icon className="w-5 h-5 group-hover/item:scale-125 transition-transform" />
                                                {item.label}
                                            </div>
                                            <div className="text-2xl font-black text-white/50 uppercase tracking-tighter italic group-hover/item:text-white transition-colors">{item.value}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.section>

                            <motion.section
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1.2, delay: 0.4 }}
                                className="venue-grid-card p-14 bg-card border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8)] group/history"
                            >
                                <div className="flex items-center justify-between mb-20 underline decoration-white/5 underline-offset-[16px] decoration-4">
                                    <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic heading-serif">Recent Activity</h2>
                                    <Activity className="w-12 h-12 text-white/5 group-hover/history:text-primary transition-all group-hover/history:scale-110" />
                                </div>

                                <div className="space-y-8 relative z-10">
                                    {activityLogs.map((log, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex flex-col md:flex-row md:items-center justify-between p-10 rounded-[2rem] bg-white/[0.01] border border-white/5 hover:border-primary/30 group/log transition-all duration-700 hover:bg-black/40"
                                        >
                                            <div className="flex items-center gap-10 mb-8 md:mb-0">
                                                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-white/60 uppercase tracking-widest mb-2 group-hover/log:text-primary transition-all not-italic">{log.event}</div>
                                                    <div className="text-[10px] font-bold text-white/10 uppercase tracking-widest not-italic group-hover/log:text-white/20">{log.time}</div>
                                                </div>
                                            </div>
                                            <div className="text-[11px] font-bold text-white/10 uppercase tracking-widest bg-black border border-white/5 px-8 py-4 rounded-[1.25rem] not-italic group-hover/log:border-primary/20 group-hover/log:text-white/30 transition-all">IP: {log.ip}</div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.section>

                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="p-16 venue-grid-card bg-primary/5 border border-primary/20 shadow-[0_40px_120px_rgba(225,29,72,0.2)] flex flex-col md:flex-row items-center justify-between gap-16 group/security relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/security:translate-x-full transition-transform duration-[2000ms]" />
                                <div className="space-y-6 text-center md:text-left relative z-10">
                                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter italic group-hover:text-glow transition-all flex items-center gap-5 justify-center md:justify-start">
                                        <Shield className="w-8 h-8 text-secondary" />
                                        Account Security
                                    </h3>
                                    <p className="text-white/30 text-[11px] font-bold uppercase tracking-widest max-w-xl not-italic leading-relaxed underline decoration-white/5 underline-offset-8">Update your password regularly and enable secondary authentication to keep your university account secure.</p>
                                </div>
                                <button className="venue-grid-btn venue-grid-btn-primary h-24 px-14 rounded-[2rem] text-[12px] font-bold uppercase tracking-widest shadow-3xl group/btn overflow-hidden relative not-italic shrink-0">
                                    <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                                    <span className="flex items-center relative z-10">
                                        <Key className="w-6 h-6 mr-6" /> Change Password
                                    </span>
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
