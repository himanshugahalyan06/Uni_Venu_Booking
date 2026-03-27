import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { SEO } from "@/components/SEO";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { insertUserSchema, InsertUser } from "@shared/schema";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    ShieldCheck,
    Lock,
    UserCircle,
    Zap,
    ArrowLeft,
    Key,
    PlusCircle,
    LogIn,
    Mail,
    Fingerprint,
    CheckCircle2,
    XCircle,
    GraduationCap,
    BookOpen,
    Building2,
    Users,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useState, useMemo } from "react";
import { z } from "zod";

const loginSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function AuthPage() {
    const { user, loginMutation, registerMutation } = useAuth();
    const [, setLocation] = useLocation();
    const [isLogin, setIsLogin] = useState(true);

    if (user) {
        setLocation("/");
        return null;
    }

    const loginForm = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });

    const registerForm = useForm<InsertUser>({
        resolver: zodResolver(insertUserSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            displayName: "",
        },
    });

    const passwordValue = registerForm.watch("password");

    const passwordStrength = useMemo(() => {
        if (!passwordValue) return [];
        return [
            { label: "8+ Characters", met: passwordValue.length >= 8 },
            { label: "Uppercase", met: /[A-Z]/.test(passwordValue) },
            { label: "Lowercase", met: /[a-z]/.test(passwordValue) },
            { label: "Number", met: /[0-9]/.test(passwordValue) },
        ];
    }, [passwordValue]);

    return (
        <div className="min-h-screen bg-background grid grid-cols-1 lg:grid-cols-2 selection:bg-primary/50 relative overflow-hidden bg-grid-modern">
            <SEO title="Sign In | UniVenue" description="Sign in to your university account to book venues and manage reservations." />

            {/* Left Hero Panel */}
            <div className="hidden lg:flex flex-col justify-center p-12 xl:p-20 relative overflow-hidden bg-black/60 backdrop-blur-[40px] border-r border-white/5">
                <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-40 animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary/15 rounded-full blur-[250px] pointer-events-none opacity-30 animate-pulse" />

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10"
                >
                    <Link href="/">
                        <button className="venue-grid-btn venue-grid-btn-outline h-14 px-8 rounded-[1.5rem] mb-12 flex items-center gap-4 group bg-white/[0.02] border-white/10 shadow-3xl text-sm not-italic">
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform duration-500" /> Back to Home
                        </button>
                    </Link>

                    <div className="inline-flex items-center gap-4 mb-10 px-6 py-2.5 bg-white/[0.03] border border-white/10 rounded-2xl text-[11px] font-bold uppercase tracking-[0.5em] text-primary shadow-inner not-italic">
                        <GraduationCap className="w-5 h-5 text-secondary animate-pulse" />
                        University Portal
                    </div>

                    <h1 className="text-5xl xl:text-7xl 2xl:text-8xl font-black text-white mb-10 tracking-tighter uppercase leading-[0.9]" style={{ fontFamily: "'Playfair Display', serif" }}>
                        Campus<br />
                        <span className="text-secondary tracking-tighter text-glow-purple">Venue</span><br />
                        Booking.
                    </h1>

                    <p className="text-lg xl:text-xl text-white/40 max-w-lg leading-relaxed font-medium border-l-4 border-primary/40 pl-8 mt-10 not-italic hover:text-white/60 transition-colors duration-700">
                        Book auditoriums, seminar halls, and labs for your departmental events. Requests are instantly sent to your HOD for approval.
                    </p>

                    <div className="mt-16 grid grid-cols-4 gap-6 max-w-sm">
                        {[
                            { icon: Building2, label: "Venues" },
                            { icon: Users, label: "Faculty" },
                            { icon: BookOpen, label: "Events" },
                            { icon: ShieldCheck, label: "HOD Sync" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 0.4, scale: 1 }}
                                whileHover={{ opacity: 1, scale: 1.1 }}
                                className="flex flex-col items-center gap-2 cursor-default"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white transition-all shadow-xl">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30 not-italic">{item.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Right Form Panel */}
            <div className="flex items-center justify-center p-6 md:p-12 lg:p-16 relative overflow-hidden bg-black/40">
                <div className="w-full max-w-lg relative z-10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={isLogin ? 'login' : 'register'}
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -30 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="venue-grid-card p-8 md:p-12 bg-card border border-white/10 shadow-[0_50px_150px_rgba(0,0,0,0.9)] relative overflow-hidden group/card"
                        >
                            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[150px] pointer-events-none group-hover/card:bg-primary/15 transition-all duration-1000" />
                            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

                            {/* Mobile back link */}
                            <Link href="/" className="lg:hidden mb-6 inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors">
                                <ArrowLeft className="w-4 h-4" /> Back to Home
                            </Link>

                            <div className="mb-10 relative z-10">
                                <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                                    {isLogin ? 'Welcome Back' : 'Create Account'}
                                </h2>
                                <div className="flex items-center gap-3">
                                    <div className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
                                    <span className="text-xs font-semibold tracking-wide text-white/30">
                                        {isLogin ? 'Sign in to your faculty or HOD account' : 'Register as a new faculty member'}
                                    </span>
                                </div>
                            </div>

                            {isLogin ? (
                                <Form {...loginForm}>
                                    <form onSubmit={loginForm.handleSubmit((d) => loginMutation.mutate(d))} className="space-y-6 relative z-10">
                                        <FormField
                                            control={loginForm.control}
                                            name="username"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1 mb-2 block">Username</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group/input">
                                                            <UserCircle className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within/input:text-primary transition-all duration-500" />
                                                            <Input {...field} placeholder="Enter your username" className="h-14 bg-black/60 border border-white/5 pl-14 pr-6 focus:border-primary/60 text-sm font-medium text-white rounded-2xl transition-all shadow-inner placeholder:text-white/15" />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage className="ml-1" />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={loginForm.control}
                                            name="password"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1 mb-2 block">Password</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group/input">
                                                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within/input:text-primary transition-all duration-500" />
                                                            <Input type="password" placeholder="Enter your password" {...field} className="h-14 bg-black/60 border border-white/5 pl-14 pr-6 focus:border-primary/60 text-sm font-medium text-white rounded-2xl transition-all shadow-inner placeholder:text-white/15" />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage className="ml-1" />
                                                </FormItem>
                                            )}
                                        />
                                        <button
                                            type="submit"
                                            disabled={loginMutation.isPending}
                                            className="venue-grid-btn venue-grid-btn-primary w-full h-16 rounded-2xl mt-6 flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-widest shadow-[0_20px_60px_rgba(225,29,72,0.35)] group/btn overflow-hidden relative not-italic"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                                            {loginMutation.isPending ? "Signing in..." : "Sign In"}
                                            <Zap className="w-5 h-5 fill-current" />
                                        </button>
                                    </form>
                                </Form>
                            ) : (
                                <Form {...registerForm}>
                                    <form onSubmit={registerForm.handleSubmit((d) => registerMutation.mutate(d))} className="space-y-5 relative z-10">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <FormField
                                                control={registerForm.control}
                                                name="username"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1 mb-2 block">Username</FormLabel>
                                                        <FormControl>
                                                            <div className="relative group/input">
                                                                <UserCircle className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within/input:text-primary transition-all duration-500" />
                                                                <Input {...field} placeholder="Choose a username" className="h-14 bg-black/60 border border-white/5 pl-14 pr-4 focus:border-primary/60 text-sm font-medium text-white rounded-2xl transition-all shadow-inner placeholder:text-white/15" />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage className="ml-1" />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={registerForm.control}
                                                name="email"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1 mb-2 block">Email</FormLabel>
                                                        <FormControl>
                                                            <div className="relative group/input">
                                                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within/input:text-primary transition-all duration-500" />
                                                                <Input {...field} placeholder="you@university.edu" className="h-14 bg-black/60 border border-white/5 pl-14 pr-4 focus:border-primary/60 text-sm font-medium text-white rounded-2xl transition-all shadow-inner placeholder:text-white/15" />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage className="ml-1" />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <FormField
                                            control={registerForm.control}
                                            name="displayName"
                                            render={({ field: { value, ...rest } }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1 mb-2 block">Full Name</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group/input">
                                                            <Fingerprint className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within/input:text-primary transition-all duration-500" />
                                                            <Input {...rest} value={value || ""} placeholder="Enter your full name" className="h-14 bg-black/60 border border-white/5 pl-14 pr-6 focus:border-primary/60 text-sm font-medium text-white rounded-2xl transition-all shadow-inner placeholder:text-white/15" />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage className="ml-1" />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={registerForm.control}
                                            name="password"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs font-bold uppercase tracking-widest text-white/30 ml-1 mb-2 block">Password</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group/input">
                                                            <Key className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within/input:text-primary transition-all duration-500" />
                                                            <Input type="password" placeholder="Create a password" {...field} className="h-14 bg-black/60 border border-white/5 pl-14 pr-6 focus:border-primary/60 text-sm font-medium text-white rounded-2xl transition-all shadow-inner placeholder:text-white/15" />
                                                        </div>
                                                    </FormControl>
                                                    <AnimatePresence>
                                                        {passwordValue && (
                                                            <motion.div
                                                                initial={{ opacity: 0, height: 0 }}
                                                                animate={{ opacity: 1, height: "auto" }}
                                                                className="mt-4 grid grid-cols-2 gap-3 px-2"
                                                            >
                                                                {passwordStrength.map((req, i) => (
                                                                    <div key={i} className="flex items-center gap-2">
                                                                        {req.met ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" /> : <XCircle className="w-4 h-4 text-white/10" />}
                                                                        <span className={`text-[10px] font-bold uppercase tracking-wider ${req.met ? "text-emerald-500" : "text-white/15"}`}>{req.label}</span>
                                                                    </div>
                                                                ))}
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                    <FormMessage className="ml-1" />
                                                </FormItem>
                                            )}
                                        />
                                        <button
                                            type="submit"
                                            disabled={registerMutation.isPending}
                                            className="venue-grid-btn venue-grid-btn-primary w-full h-16 rounded-2xl mt-6 flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-widest shadow-[0_20px_60px_rgba(225,29,72,0.35)] group/btn overflow-hidden relative not-italic"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                                            {registerMutation.isPending ? "Creating Account..." : "Create Account"}
                                            <ShieldCheck className="w-5 h-5" />
                                        </button>
                                    </form>
                                </Form>
                            )}

                            <div className="mt-10 pt-8 border-t border-white/[0.05] text-center relative z-10">
                                <p className="text-xs font-semibold text-white/20 mb-4">
                                    {isLogin ? "Don't have an account?" : 'Already have an account?'}
                                </p>
                                <button
                                    onClick={() => {
                                        setIsLogin(!isLogin);
                                        loginForm.reset();
                                        registerForm.reset();
                                    }}
                                    className="text-secondary text-sm font-bold hover:text-white transition-all flex items-center gap-3 mx-auto group underline underline-offset-4 decoration-secondary/30 hover:decoration-primary"
                                >
                                    {isLogin ? <PlusCircle className="w-5 h-5 group-hover:scale-110 transition-transform duration-500" /> : <LogIn className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-500" />}
                                    {isLogin ? 'Create New Account' : 'Sign In Instead'}
                                </button>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
