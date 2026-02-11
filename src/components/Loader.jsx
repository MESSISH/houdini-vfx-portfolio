import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/34studios.svg';

const Loader = ({ onLoadingComplete }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onLoadingComplete();
        }, 2000); // reduced to 2 seconds
        return () => clearTimeout(timer);
    }, [onLoadingComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(#1e90ff44 1px, transparent 1px), linear-gradient(90deg, #1e90ff44 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            <div className="relative z-20 flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-20 flex flex-col items-center gap-10"
                >
                    <div className="relative group">
                        {/* Digital Aura */}
                        <div className="absolute inset-0 bg-weta-accent/20 blur-3xl rounded-full animate-pulse"></div>
                        <img src={logo} alt="34 STUDIOS" className="h-40 w-auto object-contain relative z-10" />
                    </div>
                    <h2 className="text-white font-mono tracking-[2em] text-[14px] opacity-40 ml-[2em]">THIRTY FOUR</h2>
                </motion.div>

                {/* Loading Container */}
                <div className="w-64 space-y-4">
                    <div className="flex justify-between items-end">
                        <span className="text-[9px] font-mono text-weta-accent/60 tracking-widest uppercase">Initializing_Pipeline...</span>
                        <span className="text-[10px] font-mono text-white/40">v1.3.4</span>
                    </div>
                    <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="h-full bg-weta-accent shadow-[0_0_15px_rgba(0,180,255,1)]"
                        />
                    </div>
                    <div className="flex justify-center">
                        <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">
                            Syncing_ACES_Colospace...
                        </div>
                    </div>
                </div>
            </div>

            {/* Tech Corners */}
            <div className="absolute top-10 left-10 w-12 h-12 border-t border-l border-white/10" />
            <div className="absolute top-10 right-10 w-12 h-12 border-t border-r border-white/10" />
            <div className="absolute bottom-10 left-10 w-12 h-12 border-b border-l border-white/10" />
            <div className="absolute bottom-10 right-10 w-12 h-12 border-b border-r border-white/10" />
        </motion.div>
    );
};

export default Loader;
