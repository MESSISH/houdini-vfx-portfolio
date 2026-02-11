import React from 'react';
import { motion } from 'framer-motion';

const Node = ({ x, y, label, type, delay = 0 }) => (
    <motion.div
        drag
        dragMomentum={false}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ delay, duration: 0.5 }}
        style={{ left: x, top: y }}
        className="absolute group z-30 cursor-grab active:cursor-grabbing pointer-events-auto"
    >
        <div className="absolute w-[1px] h-16 bg-gradient-to-b from-weta-accent/20 to-transparent left-1/2 -top-16 pointer-events-none group-hover:from-weta-accent/60 transition-colors duration-500"></div>

        <div className="bg-zinc-900/90 border border-white/5 w-32 px-3 py-2 rounded-sm shadow-xl group-hover:border-weta-accent/30 transition-colors backdrop-blur-md">
            <div className={`h-1 w-full mb-2 ${type === 'sop' ? 'bg-cyan-500/40' : 'bg-orange-500/40'}`}></div>
            <div className="text-[9px] font-mono text-white/70 group-hover:text-weta-accent transition-colors truncate uppercase tracking-tighter">{label}</div>

            <div className="flex justify-between mt-2 px-0.5">
                <div className="w-[3px] h-[3px] bg-zinc-800 rounded-full"></div>
                <div className="w-[3px] h-[3px] bg-zinc-800 rounded-full"></div>
            </div>
        </div>
    </motion.div>
);

const NodeNetworkOverlay = () => {
    return (
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none select-none">
            {/* Optimized Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

            {/* Subnets - Simplified for performance */}
            <div className="absolute top-[15%] left-[10%] w-[30%] h-[70%] border border-dashed border-white/5 rounded-lg pointer-events-none"></div>

            {/* Core Nodes */}
            <Node x="12%" y="25%" label="source_import" type="sop" delay={0.1} />
            <Node x="18%" y="45%" label="vdb_convert" type="sop" delay={0.2} />
            <Node x="15%" y="65%" label="sim_solver" type="sop" delay={0.3} />

            <Node x="82%" y="30%" label="render_node" type="rop" delay={0.4} />
            <Node x="85%" y="60%" label="output_vdb" type="sop" delay={0.5} />

            {/* Floating VEX Snippet - Static for performance unless explicitly interacted with */}
            <motion.div
                drag
                dragMomentum={false}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 bg-zinc-900/95 border border-white/5 p-5 rounded-sm shadow-2xl backdrop-blur-xl cursor-grab active:cursor-grabbing max-w-[280px] pointer-events-auto"
            >
                <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                    <span className="text-[8px] font-mono text-cyan-500/60 uppercase tracking-widest">vex_code_v12</span>
                    <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-800"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-800"></div>
                    </div>
                </div>
                <div className="font-mono text-[9px] space-y-1 text-cyan-400/60 leading-tight">
                    <div><span className="text-gray-500">float</span> d = <span className="text-white">@density</span>;</div>
                    <div><span className="text-white">@P</span> += <span className="text-gray-400">curlnoise</span>(<span className="text-white">@P</span>) * d;</div>
                    <div className="text-[8px] text-gray-700 mt-2">// Force update</div>
                </div>
            </motion.div>
        </div>
    );
};

export default React.memo(NodeNetworkOverlay);
