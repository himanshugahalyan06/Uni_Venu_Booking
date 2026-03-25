import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VenueCard } from "@/components/VenueCard";
import { useQuery } from "@tanstack/react-query";
import { Venue } from "@shared/schema";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SEO } from "@/components/SEO";
import {
    Search,
    Filter,
    X,
    LayoutGrid,
    Navigation,
    Activity,
    MapPin,
    Users,
    Building,
    Library,
    FlaskConical,
    Presentation,
    Award,
    School,
    Cpu,
    Radio,
    Fingerprint
} from "lucide-react";

const VENUE_TYPES = [
    { value: "all", label: "ALL_NODES", icon: LayoutGrid },
    { value: "lab", label: "RESEARCH_LABS", icon: FlaskConical },
    { value: "seminar_hall", label: "SEMINAR_VAULTS", icon: Presentation },
    { value: "auditorium", label: "H_HEMISPHERE", icon: Library },
    { value: "event_room", label: "ACADEMIC_LOUNGE", icon: Award },
];

export default function Venues() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const { data: venues, isLoading } = useQuery<Venue[]>({
        queryKey: ["/api/venues"],
    });

    const filteredVenues = useMemo(() => {
        if (!venues) return [];
        return venues.filter((v) => {
            const matchesSearch =
                v.name.toLowerCase().includes(search.toLowerCase()) ||
                v.block.toLowerCase().includes(search.toLowerCase()) ||
                v.description.toLowerCase().includes(search.toLowerCase());
            const matchesFilter = filter === "all" || v.type === filter;
            return matchesSearch && matchesFilter;
        });
    }, [venues, search, filter]);

    const venueCount = filteredVenues.length;

    return (
        <div className="min-h-screen bg-background flex flex-col selection:bg-primary/50 relative overflow-hidden bg-grid-modern">
            <SEO title="Node Matrix | Campus Grid" description="Discovery and allocation of high-fidelity campus venues within the Digital Neural Matrix." />

            {/* Matrix Aura */}
            <div className="fixed top-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[300px] pointer-events-none opacity-30 animate-pulse" />
            <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[250px] pointer-events-none opacity-20 animate-pulse" />

            <Navbar />

            <main className="flex-1 pt-44 md:pt-64 pb-44">
                <div className="venue-grid-container px-6 md:px-12">
                    {/* Quantum Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-16 mb-40 relative">
                        <div className="max-w-4xl">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8, x: -20 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="inline-flex items-center gap-5 px-8 py-3 bg-white/[0.03] border border-white/5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-[0.6em] text-primary mb-12 shadow-3xl"
                            >
                                <Cpu className="w-5 h-5 text-secondary animate-pulse" />
                                NODE_DISCOVERY_SYNC
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                                className="h1-hero text-white tracking-tighter leading-[0.85] uppercase italic lg:text-9xl"
                            >
                                NODE<br />
                                MATRIX <span className="text-secondary tracking-tighter not-italic text-glow-purple underline decoration-primary/30 underline-offset-[12px]">FILTER.</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 0.3 }}
                                className="text-xl md:text-3xl text-white/30 mt-16 font-medium italic leading-relaxed border-l-4 border-primary/40 pl-12 underline decoration-primary/10 underline-offset-[16px] decoration-4"
                            >
                                Exploring {venues?.length || 0} designated nodes.
                                Secure sovereign allocation for faculty and independent research fellows.
                            </motion.p>
                        </div>

                        <div className="flex flex-col items-end gap-8 text-right bg-white/[0.02] border border-white/5 p-12 rounded-[2.5rem] backdrop-blur-3xl shadow-3xl group hover:border-primary/30 transition-all">
                            <div className="text-[11px] font-black uppercase tracking-[0.6em] text-white/10 mb-4 italic group-hover:text-primary transition-colors">GRID_STATUS: ACTIVE</div>
                            <div className="flex items-center gap-14">
                                <div>
                                    <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 italic">Total_Nodes</div>
                                    <div className="text-6xl font-black text-white heading-serif italic group-hover:scale-110 transition-transform">{venues?.length || 0}</div>
                                </div>
                                <div className="w-px h-20 bg-white/10" />
                                <div>
                                    <div className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mb-4 italic">Filtered_Node</div>
                                    <div className="text-6xl font-black text-primary heading-serif italic group-hover:scale-110 transition-transform group-hover:text-glow">{venueCount}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Matrix Control Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="sticky top-44 z-40 mb-32"
                    >
                        <div className="venue-grid-card p-6 bg-card border border-white/10 shadow-3xl text-center flex flex-col lg:flex-row gap-8 items-center">
                            <div className="w-full lg:w-[40%] relative group">
                                <Search className="absolute left-10 top-1/2 -translate-y-1/2 w-6 h-6 text-white/20 group-focus-within:text-primary transition-all duration-500" />
                                <input
                                    type="text"
                                    placeholder="SEARCH BY BUILDING, ROOM OR NODE ID..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full h-20 bg-black/60 border border-white/5 rounded-[1.5rem] pl-20 pr-10 text-[11px] font-black uppercase tracking-[0.3em] text-white focus:border-primary/60 focus:ring-0 shadow-inner transition-all placeholder:text-white/10 italic"
                                />
                                {search && (
                                    <button
                                        onClick={() => setSearch("")}
                                        className="absolute right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 hover:text-white transition-all hover:bg-white/10"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                )}
                            </div>

                            <div className="w-full lg:w-[60%] flex flex-wrap items-center justify-center lg:justify-end gap-6">
                                {VENUE_TYPES.map((type) => (
                                    <button
                                        key={type.value}
                                        onClick={() => setFilter(type.value)}
                                        className={`h-20 px-10 rounded-[1.5rem] flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.4em] transition-all border group relative overflow-hidden italic ${filter === type.value
                                            ? "bg-gradient-to-br from-primary to-secondary border-primary/40 text-white shadow-[0_0_40px_rgba(225,29,72,0.4)] scale-105"
                                            : "bg-white/[0.03] border-white/5 text-white/30 hover:bg-white/10 hover:border-white/20 hover:text-white"
                                            }`}
                                    >
                                        <type.icon className={`w-6 h-6 transition-all duration-500 ${filter === type.value ? "scale-125 rotate-6 text-glow" : "group-hover:scale-110"}`} />
                                        {type.label}
                                        {filter === type.value && (
                                            <motion.div layoutId="nav-active" className="absolute inset-0 bg-white/10 pointer-events-none" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Node Grid Matrix */}
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-64 gap-12">
                            <motion.div
                                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-24 h-24 border-4 border-t-primary border-r-secondary border-b-primary/20 border-l-secondary/20 rounded-[2rem] shadow-[0_0_50px_rgba(225,29,72,0.3)]"
                            />
                            <span className="text-[12px] font-black tracking-[1em] text-white/20 uppercase animate-pulse italic">Synchronizing Node Matrix...</span>
                        </div>
                    ) : filteredVenues.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
                            <AnimatePresence mode="popLayout">
                                {filteredVenues.map((venue, i) => (
                                    <motion.div
                                        key={venue.id}
                                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                        transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                        layout
                                    >
                                        <VenueCard venue={venue} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="py-64 text-center rounded-[4rem] bg-white/[0.01] border-4 border-dashed border-white/5 shadow-inner"
                        >
                            <div className="w-28 h-28 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-12 text-white/10 group animate-pulse">
                                <Radio className="w-12 h-12" />
                            </div>
                            <h3 className="text-5xl font-black text-white/40 mb-8 heading-serif italic uppercase tracking-tighter">NODE_DISCONNECTED</h3>
                            <p className="text-white/20 text-[11px] font-black uppercase tracking-[0.6em] italic">No active campus nodes matching your current query spectrum.</p>
                            <button
                                onClick={() => { setSearch(""); setFilter("all"); }}
                                className="mt-16 text-primary font-black uppercase tracking-[0.8em] text-[11px] hover:text-white transition-all hover:scale-110 underline-offset-[12px] underline"
                            >
                                RESET_MATRIX_FILTERS
                            </button>
                        </motion.div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
