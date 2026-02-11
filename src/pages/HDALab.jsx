import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Lock, Construction, AlertCircle } from 'lucide-react';

const HDALab = () => {
    return (
        <div className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-5 pointer-events-none">
                <Construction size={400} />
            </div>

            <div className="relative z-10 text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-3 px-4 py-2 border border-weta-accent/30 bg-weta-accent/5 rounded-full text-weta-accent font-mono text-[10px] tracking-[0.3em] uppercase mb-4"
                >
                    <AlertCircle size={14} />
                    System_Status: Encrypting_Data
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl md:text-8xl font-black tracking-tighter text-white"
                >
                    HDA_LAB <span className="text-gray-800">/</span><br />
                    <span className="text-weta-accent">COMING_SOON</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-400 max-w-lg mx-auto font-mono text-xs uppercase tracking-widest leading-relaxed"
                >
                    The technical repository of custom Houdini Digital Assets and VRC/Rendering solvers is currently being synchronized with the production server.
                </motion.p>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="w-32 h-[1px] bg-weta-accent/40 mx-auto"
                />

                <div className="pt-8 flex flex-col items-center gap-4">
                    <div className="flex gap-4">
                        <div className="w-2 h-2 rounded-full bg-weta-accent animate-pulse"></div>
                        <div className="w-2 h-2 rounded-full bg-weta-accent/40"></div>
                        <div className="w-2 h-2 rounded-full bg-weta-accent/20"></div>
                    </div>
                    <span className="text-[9px] font-mono text-gray-700 uppercase tracking-[0.5em]">Initializing_Repository_v1.0.4</span>
                </div>
            </div>

            {/* Decorative Side Info */}
            <div className="absolute bottom-12 left-12 opacity-20 hidden md:block">
                <div className="text-[9px] font-mono">
                    <span className="text-weta-accent">#</span> NODE_ACCESS: RESTRICTED<br />
                    <span className="text-weta-accent">#</span> ENCRYPTION: AES_256
                </div>
            </div>

            <div className="absolute bottom-12 right-12 opacity-20 hidden md:block text-right">
                <div className="text-[9px] font-mono">
                    VFX_DEPT_PORTAL<br />
                    EST_STABLE_LOAD: Q1_2026
                </div>
            </div>
        </div>
    );
};

export default HDALab;
