import { Venue } from "@shared/schema";
import { Link } from "wouter";
import {
    Users,
    MapPin,
    ArrowRight,
    Zap,
    Star,
    Building,
    LayoutGrid,
    Clock,
    Award,
    School,
    FlaskConical,
    Presentation,
    Library,
    Cpu,
    Radio
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface VenueCardProps {
    venue: Venue;
}

const TYPE_ICONS: Record<string, LucideIcon> = {
    lab: FlaskConical,
    seminar_hall: Presentation,
    auditorium: Library,
    event_room: Award,
};

const TYPE_LABELS: Record<string, string> = {
    lab: "RESEARCH_LAB",
    seminar_hall: "SEMINAR_VAULT",
    auditorium: "H_HEMISPHERE",
    event_room: "ACADEMIC_LOUNGE",
};

export function VenueCard({ venue }: VenueCardProps) {
    const Icon = TYPE_ICONS[venue.type] || School;
    const label = TYPE_LABELS[venue.type] || "CAMPUS_NODE";

    return (
        <div className="group relative">
            {/* Dynamic Aura Backdrop */}
            <div className="absolute top-[-15%] left-[-15%] w-[130%] h-[130%] bg-primary/20 rounded-full blur-[120px] pointer-events-none opacity-0 group-hover:opacity-30 transition-all duration-1000 group-hover:scale-110" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] bg-secondary/10 rounded-full blur-[100px] pointer-events-none opacity-0 group-hover:opacity-20 transition-all duration-1000 delay-100" />

            <div className="venue-grid-card h-full flex flex-col bg-card border border-white/5 shadow-3xl overflow-hidden relative z-10 transition-all duration-700 hover:border-primary/40">
                <div className="relative h-80 md:h-96 overflow-hidden">
                    <img
                        src={venue.image}
                        alt={venue.name}
                        className="w-full h-full object-cover transition-all duration-[1500ms] group-hover:scale-110 group-hover:brightness-50 brightness-[0.4] group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20 mix-blend-overlay" />

                    {/* Quantum Badge */}
                    <div className="absolute top-10 left-10 flex items-center gap-4 px-6 py-3 bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-2xl shadow-3xl group-hover:border-primary/40 transition-all">
                        <Icon className="w-5 h-5 text-primary group-hover:text-glow transition-all" />
                        <span className="text-[10px] font-black tracking-[0.5em] uppercase text-white/70 leading-none italic">{label}</span>
                    </div>

                    {/* Capacity Matrix */}
                    <div className="absolute bottom-10 right-10 w-24 h-24 bg-black/60 backdrop-blur-3xl border border-white/5 rounded-3xl flex flex-col items-center justify-center shadow-3xl group-hover:bg-primary group-hover:border-primary/50 transition-all duration-700 overflow-hidden">
                        <Users className="w-6 h-6 text-white/30 mb-2 group-hover:text-white group-hover:scale-110 transition-all" />
                        <span className="text-2xl font-black text-white leading-none tracking-tighter italic">{venue.capacity}</span>
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                </div>

                <div className="p-12 flex flex-col flex-1 relative">
                    <div className="flex items-center gap-5 text-primary text-[10px] font-black uppercase tracking-[0.6em] mb-8 italic group-hover:translate-x-2 transition-transform duration-500">
                        <Cpu className="w-5 h-5 text-secondary animate-pulse" />
                        {venue.block} / NODE_{venue.floor || 'G'}
                    </div>

                    <h3 className="text-4xl font-black text-white mb-8 group-hover:text-primary transition-all tracking-tighter heading-serif leading-none uppercase italic">
                        {venue.name.split(' ').map((word, i) => (
                            <span key={i} className={i % 2 !== 0 ? "text-secondary text-glow-purple" : ""}>{word} </span>
                        ))}
                    </h3>

                    <p className="text-sm text-white/20 leading-relaxed mb-12 font-medium italic border-l-2 border-white/5 pl-8 underline decoration-white/5 underline-offset-[12px] group-hover:text-white/40 transition-colors">
                        {venue.description.substring(0, 120)}...
                    </p>

                    <div className="flex flex-wrap gap-4 mb-14">
                        {venue.amenities.slice(0, 3).map((a, i) => (
                            <div key={i} className="px-5 py-2.5 bg-white/[0.02] border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-white/30 flex items-center gap-3 group-hover:bg-white/5 transition-all hover:text-primary hover:border-primary/20 cursor-default">
                                <Star className="w-4 h-4 text-primary" />
                                {a}
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto pt-12 border-t border-white/[0.03]">
                        <Link href={`/venues/${venue.id}`}>
                            <button className="venue-grid-btn venue-grid-btn-primary w-full h-20 rounded-[1.5rem] group/btn overflow-hidden relative text-[11px] font-black shadow-3xl italic tracking-[0.4em]">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                                <span className="flex items-center justify-center relative z-10">
                                    INITIALIZE_SYNC
                                    <ArrowRight className="w-6 h-6 ml-6 group-hover/btn:translate-x-4 transition-transform duration-500" />
                                </span>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
