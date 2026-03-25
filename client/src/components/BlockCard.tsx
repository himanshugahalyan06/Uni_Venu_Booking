import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Building, Zap, Cpu } from "lucide-react";
import type { Block } from "@/data/venues";

interface BlockCardProps {
    block: Block;
    index?: number;
}

export function BlockCard({ block, index = 0 }: BlockCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
        >
            <Link href={`/venues/${block.id}`}>
                <div className="venue-grid-glass p-8 md:p-14 rounded-[3.5rem] border-white/5 relative overflow-hidden group hover:border-primary/40 transition-all duration-500 h-full flex flex-col cursor-pointer overflow-hidden transition-all hover:bg-white/[0.05] hover:border-primary/40 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.3)]">
                    {/* Background Visual */}
                    <div
                        className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-[80px] opacity-10 group-hover:opacity-30 transition-all"
                        style={{ background: block.color }}
                    />

                    <div className="relative z-10 flex flex-col h-full">
                        <div className="flex items-start justify-between mb-10">
                            <div
                                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-6 overflow-hidden relative border border-white/10"
                                style={{ background: `${block.color}15` }}
                            >
                                <span className="relative z-10">{block.icon}</span>
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[9px] uppercase font-black tracking-[0.4em] text-white/20 mb-1">Sector Code</span>
                                <span className="text-2xl font-black tracking-tighter text-white uppercase italic" style={{ color: block.color }}>
                                    {block.shortName}
                                </span>
                            </div>
                        </div>

                        <h3 className="text-3xl font-black mb-4 tracking-tight group-hover:text-primary transition-colors uppercase italic leading-none">{block.name}</h3>
                        <p className="text-sm text-white/30 font-medium leading-relaxed mb-10 line-clamp-2">
                            {block.description}
                        </p>

                        <div className="mt-auto pt-10 border-t border-white/5 grid grid-cols-2 gap-6">
                            <div className="flex flex-col">
                                <span className="text-[9px] uppercase font-black tracking-widest text-primary/40 mb-2 underline underline-offset-4 decoration-primary/20">Active Nodes</span>
                                <div className="flex items-center gap-3">
                                    <Cpu className="w-4 h-4 text-primary" />
                                    <span className="font-black text-xl text-white tracking-tighter">{block.venues.length.toString().padStart(2, '0')}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-[9px] uppercase font-black tracking-widest text-secondary/40 mb-2 underline underline-offset-4 decoration-secondary/20">Neural_Cap.</span>
                                <div className="flex items-center gap-3 text-right">
                                    <span className="font-black text-xl text-white tracking-tighter">{block.venues.reduce((acc, v) => acc + v.capacity, 0).toString().padStart(3, '0')}</span>
                                    <Zap className="w-4 h-4 text-secondary active-pulse" />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-10">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 text-white/20 group-hover:text-primary transition-colors">
                                <div className="w-4 h-[1px] bg-white/10 group-hover:bg-primary group-hover:w-8 transition-all" />
                                Access Overview
                            </span>
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-transparent transition-all shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
