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
    Database,
    Cpu,
    PlusCircle,
    LogIn,
    Mail,
    Fingerprint,
    CheckCircle2,
    XCircle,
    GraduationCap,
    School,
    Globe,
    Radio,
    Terminal
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useState, useMemo } from "react";
import { z } from "zod";

const loginSchema = z.object({
    username: z.string().min(1, "Academic identifier is required"),
    password: z.string().min(1, "Access key is required"),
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
            { label: "8+ Chars", met: passwordValue.length >= 8 },
            { label: "Majuscule", met: /[A-Z]/.test(passwordValue) },
            { label: "Minuscule", met: /[a-z]/.test(passwordValue) },
            { label: "Numeric", met: /[0-9]/.test(passwordValue) },
        ];
    }, [passwordValue]);

    return (
        <div className="min-h-screen bg-background grid grid-cols-1 lg:grid-cols-2 selection:bg-primary/50 relative overflow-hidden bg-grid-modern italic">
            <SEO title="Quantum Gateway | Campus Grid" description="Authorize your academic credentials to access the Sovereign University Matrix." />

            {/* Left Hero Panel */}
            <div className="hidden lg:flex flex-col justify-center p-24 md:p-40 relative overflow-hidden bg-black/60 backdrop-blur-[40px] border-r border-white/5">
                <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-40 animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary/15 rounded-full blur-[250px] pointer-events-none opacity-30 animate-pulse" />

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10"
                >
                    <Link href="/">
                        <button className="venue-grid-btn venue-grid-btn-outline h-16 px-10 rounded-[1.5rem] mb-20 flex items-center gap-6 group bg-white/[0.02] border-white/10 shadow-3xl">
                            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-3 transition-transform duration-500" /> NODE_LIST_RETURN
                        </button>
                    </Link>

                    <div className="inline-flex items-center gap-5 mb-14 px-8 py-3 bg-white/[0.03] border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-[0.7em] text-primary shadow-inner">
                        <Terminal className="w-6 h-6 text-secondary animate-pulse" />
                        SYSTEM_SOVEREIGN_ACCESS
                    </div>

                    <h1 className="h1-hero text-white mb-14 tracking-tighter uppercase italic leading-[0.85] lg:text-[10rem]">
                        SYTEM<br />
                        <span className="text-secondary tracking-tighter not-italic text-glow-purple underline decoration-primary/40 underline-offset-[14px]">QUANTUM_</span><br />
                        IDENTITY.
                    </h1>

                    <p className="text-xl md:text-3xl text-white/30 max-w-2xl leading-relaxed font-medium border-l-8 border-primary/40 pl-14 mt-24 italic underline decoration-white/5 underline-offset-[16px] decoration-4 leading-relaxed hover:text-white transition-colors duration-700">
                        Authorized synchronization of faculty and high-fidelity research credentials within the Sovereign Campus Matrix.
                    </p>

                    <div className="mt-32 grid grid-cols-4 gap-10 max-w-md">
                        {[Fingerprint, Radio, Cpu, ShieldCheck].map((Icon, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 0.3, scale: 1 }}
                                whileHover={{ opacity: 1, scale: 1.2, rotate: 12 }}
                                className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white transition-all shadow-3xl cursor-crosshair"
                            >
                                <Icon className="w-8 h-8" />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Right Form Panel */}
            <div className="flex items-center justify-center p-8 md:p-32 relative overflow-hidden bg-black/40">
                <div className="w-full max-w-2xl relative z-10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={isLogin ? 'login' : 'register'}
                            initial={{ opacity: 0, scale: 0.9, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: -50 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="venue-grid-card p-14 md:p-20 bg-card border border-white/10 shadow-[0_50px_150px_rgba(0,0,0,0.9)] relative overflow-hidden group/card"
                        >
                            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px] pointer-events-none group-hover/card:bg-primary/20 transition-all duration-1000" />
                            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

                            <div className="mb-20 relative z-10">
                                <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 uppercase heading-serif italic leading-none">
                                    {isLogin ? 'MATRIX_SYNC' : 'PROVISION_'}
                                </h2>
                                <div className="flex items-center gap-5">
                                    <div className="w-3 h-3 rounded-full bg-primary animate-ping" />
                                    <span className="text-[11px] font-black tracking-[0.6em] text-white/20 uppercase italic transition-colors group-hover/card:text-white/40">
                                        {isLogin ? 'ESTABLISHING_IDENTITY_LOCK...' : 'MAPPING_QUANTUM_PROFILE...'}
                                    </span>
                                </div>
                            </div>

                            {isLogin ? (
                                <Form {...loginForm}>
                                    <form onSubmit={loginForm.handleSubmit((d) => loginMutation.mutate(d))} className="space-y-12 relative z-10">
                                        <FormField
                                            control={loginForm.control}
                                            name="username"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-[11px] font-black uppercase tracking-[0.5em] text-white/20 ml-4 mb-6 block italic">ACADEMIC_IDENTIFIER_</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group/input">
                                                            <Fingerprint className="absolute left-8 top-1/2 -translate-y-1/2 w-7 h-7 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                            <Input {...field} placeholder="IDENTITY_CID" className="h-20 bg-black/60 border border-white/5 pl-24 pr-8 focus:border-primary/60 text-[11px] font-black uppercase tracking-[0.4em] text-white rounded-[1.5rem] transition-all shadow-inner italic placeholder:text-white/5" />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage className="ml-4" />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={loginForm.control}
                                            name="password"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-[11px] font-black uppercase tracking-[0.5em] text-white/20 ml-4 mb-6 block italic">ACCESS_KEY_CIPHER_</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group/input">
                                                            <Lock className="absolute left-8 top-1/2 -translate-y-1/2 w-7 h-7 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                            <Input type="password" placeholder="••••••••" {...field} className="h-20 bg-black/60 border border-white/5 pl-24 pr-8 focus:border-primary/60 text-[11px] font-black text-white rounded-[1.5rem] transition-all shadow-inner" />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage className="ml-4" />
                                                </FormItem>
                                            )}
                                        />
                                        <button
                                            type="submit"
                                            disabled={loginMutation.isPending}
                                            className="venue-grid-btn venue-grid-btn-primary w-full h-24 rounded-[2rem] mt-16 flex items-center justify-center gap-6 text-[12px] font-black uppercase tracking-[0.8em] shadow-[0_25px_80px_rgba(225,29,72,0.4)] group/btn overflow-hidden relative italic"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                                            {loginMutation.isPending ? "LOCKING_SYNC..." : "INITIALIZE_SYNC"}
                                            <Zap className="w-6 h-6 fill-current" />
                                        </button>
                                    </form>
                                </Form>
                            ) : (
                                <Form {...registerForm}>
                                    <form onSubmit={registerForm.handleSubmit((d) => registerMutation.mutate(d))} className="space-y-10 relative z-10">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <FormField
                                                control={registerForm.control}
                                                name="username"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[11px] font-black uppercase tracking-[0.5em] text-white/20 ml-4 mb-6 block italic">QUANTUM_CID_</FormLabel>
                                                        <FormControl>
                                                            <div className="relative group/input">
                                                                <UserCircle className="absolute left-8 top-1/2 -translate-y-1/2 w-7 h-7 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                                <Input {...field} placeholder="@FELLOW_ID" className="h-20 bg-black/60 border border-white/5 pl-24 pr-8 focus:border-primary/60 text-[11px] font-black uppercase tracking-[0.2em] text-white rounded-[1.5rem] transition-all shadow-inner italic placeholder:text-white/5" />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage className="ml-4" />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={registerForm.control}
                                                name="email"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[11px] font-black uppercase tracking-[0.5em] text-white/20 ml-4 mb-6 block italic">MAIL_COMM_</FormLabel>
                                                        <FormControl>
                                                            <div className="relative group/input">
                                                                <Mail className="absolute left-8 top-1/2 -translate-y-1/2 w-7 h-7 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                                <Input {...field} placeholder="user@edu.sync" className="h-20 bg-black/60 border border-white/5 pl-24 pr-8 focus:border-primary/60 text-[11px] font-black text-white rounded-[1.5rem] transition-all shadow-inner italic placeholder:text-white/5" />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage className="ml-4" />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <FormField
                                            control={registerForm.control}
                                            name="displayName"
                                            render={({ field: { value, ...rest } }) => (
                                                <FormItem>
                                                    <FormLabel className="text-[11px] font-black uppercase tracking-[0.5em] text-white/20 ml-4 mb-6 block italic">DESIGNATION_LABEL_</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group/input">
                                                            <Cpu className="absolute left-8 top-1/2 -translate-y-1/2 w-7 h-7 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                            <Input {...rest} value={value || ""} placeholder="NOMINAL_FULL_NAME" className="h-20 bg-black/60 border border-white/5 pl-24 pr-8 focus:border-primary/60 text-[11px] font-black uppercase tracking-[0.2em] text-white rounded-[1.5rem] transition-all shadow-inner italic" />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage className="ml-4" />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={registerForm.control}
                                            name="password"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-[11px] font-black uppercase tracking-[0.5em] text-white/20 ml-4 mb-6 block italic">SOVEREIGN_CIPHER_</FormLabel>
                                                    <FormControl>
                                                        <div className="relative group/input">
                                                            <Key className="absolute left-8 top-1/2 -translate-y-1/2 w-7 h-7 text-white/10 group-focus-within/input:text-primary transition-all duration-500" />
                                                            <Input type="password" placeholder="••••••••" {...field} className="h-20 bg-black/60 border border-white/5 pl-24 pr-8 focus:border-primary/60 text-[11px] font-black text-white rounded-[1.5rem] transition-all shadow-inner" />
                                                        </div>
                                                    </FormControl>
                                                    <AnimatePresence>
                                                        {passwordValue && (
                                                            <motion.div
                                                                initial={{ opacity: 0, height: 0 }}
                                                                animate={{ opacity: 1, height: "auto" }}
                                                                className="mt-8 grid grid-cols-2 gap-6 px-4"
                                                            >
                                                                {passwordStrength.map((req, i) => (
                                                                    <div key={i} className="flex items-center gap-4">
                                                                        {req.met ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]" /> : <XCircle className="w-5 h-5 text-white/5" />}
                                                                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${req.met ? "text-emerald-500" : "text-white/10"}`}>{req.label}</span>
                                                                    </div>
                                                                ))}
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                    <FormMessage className="ml-4" />
                                                </FormItem>
                                            )}
                                        />
                                        <button
                                            type="submit"
                                            disabled={registerMutation.isPending}
                                            className="venue-grid-btn venue-grid-btn-primary w-full h-24 rounded-[2rem] mt-16 flex items-center justify-center gap-6 text-[12px] font-black uppercase tracking-[0.8em] shadow-[0_25px_80px_rgba(225,29,72,0.4)] group/btn overflow-hidden relative italic"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                                            {registerMutation.isPending ? "MAPPING_CELL..." : "PROVISION_NODE"}
                                            <ShieldCheck className="w-6 h-6" />
                                        </button>
                                    </form>
                                </Form>
                            )}

                            <div className="mt-20 pt-16 border-t border-white/[0.03] text-center relative z-10">
                                <p className="text-[11px] font-black text-white/10 uppercase tracking-[0.8em] mb-10 italic">
                                    {isLogin ? 'NEW_CELL_DETECTION' : 'CELL_ALREADY_MAPPED'}
                                </p>
                                <button
                                    onClick={() => {
                                        setIsLogin(!isLogin);
                                        loginForm.reset();
                                        registerForm.reset();
                                    }}
                                    className="text-secondary text-[11px] font-black uppercase tracking-[0.5em] hover:text-white transition-all flex items-center gap-8 mx-auto group underline underline-offset-[14px] decoration-secondary/20 hover:decoration-primary"
                                >
                                    {isLogin ? <PlusCircle className="w-6 h-6 group-hover:scale-125 transition-transform duration-500" /> : <LogIn className="w-6 h-6 group-hover:-translate-x-3 transition-transform duration-500" />}
                                    {isLogin ? 'CREATE_FELLOW_NODE' : 'BACK_TO_IDENTITY_SYNC'}
                                </button>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
