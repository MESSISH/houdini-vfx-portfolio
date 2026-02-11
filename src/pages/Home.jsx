import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Play, Zap } from 'lucide-react';
import GlitchText from '../components/GlitchText';
import VFXHomeBackground from '../components/VFXHomeBackground';
import NodeNetworkOverlay from '../components/NodeNetworkOverlay';
import ViewportHUD from '../components/ViewportHUD';
import { playSound } from '../utils/sounds';

const Home = ({ onPlayReel, isXray, setIsXray }) => {
    // Parallax logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const isMobile = window.innerWidth < 768;
        const factor = isMobile ? 80 : 25; // Less movement on mobile
        const moveX = (clientX - window.innerWidth / 2) / factor;
        const moveY = (clientY - window.innerHeight / 2) / factor;
        mouseX.set(moveX);
        mouseY.set(moveY);
    };

    // Transform mouse values into tilt and rotation
    const rotateX = useTransform(mouseY, (val) => -val);
    const rotateY = useTransform(mouseX, (val) => val);

    return (
        <div
            className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center cursor-none"
            onMouseMove={handleMouseMove}
        >
            {/* Digital Scanner Effect */}
            <motion.div
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-weta-accent/30 to-transparent z-40 pointer-events-none"
            />

            {/* Background Layer */}
            <div className={`absolute inset-0 z-0 transition-opacity duration-1000 ${isXray ? 'opacity-30 grayscale' : 'opacity-100'}`}>
                <VFXHomeBackground isXray={isXray} />
                <div className="absolute inset-0 z-[1] opacity-30 pointer-events-none">
                    <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                        <source src="https://videos.pexels.com/video-files/1943483/1943483-hd_1920_1080_25fps.mp4" type="video/mp4" />
                    </video>
                </div>
            </div>

            {/* X-Ray Overlays */}
            <AnimatePresence>
                {isXray && (
                    <div className="absolute inset-0 z-20 pointer-events-none">
                        <NodeNetworkOverlay />
                        <ViewportHUD />
                    </div>
                )}
            </AnimatePresence>

            {/* X-Ray Toggle Button */}
            <button
                onClick={() => {
                    setIsXray(!isXray);
                    playSound(isXray ? 'click' : 'glitch');
                }}
                className={`absolute bottom-12 right-12 z-50 flex items-center gap-3 px-6 py-3 border transition-all duration-500 font-mono text-[10px] tracking-widest ${isXray ? 'bg-weta-accent text-black border-weta-accent' : 'bg-white/5 text-white border-white/20 hover:border-weta-accent'}`}
            >
                <Zap size={14} fill={isXray ? "currentColor" : "none"} />
                {isXray ? "TECH_VIEW: ACTIVE" : "TECH_VIEW: BYPASS"}
            </button>

            {/* Content wrapper with 3D Parallax */}
            <div className="relative z-10 flex flex-col items-center">
                <motion.div
                    style={{
                        rotateX,
                        rotateY,
                        perspective: 1000,
                        transformStyle: "preserve-3d"
                    }}
                    className="text-center px-4 max-w-5xl mx-auto flex flex-col items-center select-none"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        style={{ translateZ: 50 }}
                    >
                        <h2 className="text-weta-accent font-mono tracking-[1em] text-[10px] font-bold mb-6 uppercase opacity-60">
                            EST. 2026
                        </h2>
                        <h1 className="text-5xl md:text-[10rem] font-bold tracking-tighter text-white mb-4 leading-[0.85] drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                            THIRTY FOUR<br />
                            <span className="text-white opacity-80">STUDIOS</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        style={{ translateZ: 30 }}
                        className="text-xs md:text-sm text-white mb-12 max-w-xl mx-auto font-mono uppercase tracking-[0.5em]"
                    >
                        Scientific approach to digital aesthetics.
                    </motion.p>
                </motion.div>

                {/* Static Button */}
                <button
                    onMouseEnter={() => playSound('hover')}
                    onClick={() => {
                        playSound('transition');
                        onPlayReel();
                    }}
                    className="group relative inline-flex items-center gap-6 px-16 py-5 border border-white/10 text-white font-bold tracking-[0.3em] hover:bg-weta-accent hover:text-black transition-all duration-500 overflow-hidden"
                >
                    <Play size={12} fill="currentColor" />
                    <span className="text-[10px] uppercase">Initialize_Showreel</span>
                    <div className="absolute inset-0 bg-weta-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-10"></div>
                </button>
            </div>

            {/* Decorative info */}
            <div className="absolute bottom-12 left-12 hidden md:block">
                <div className="text-[9px] font-mono text-gray-600 uppercase tracking-widest opacity-40 leading-relaxed text-left">
                    // ENGINE: OBSIDIAN_SOLVER<br />
                    // PIPELINE: ACEScg_STABLE<br />
                    // DEV: ITSISRAEL
                </div>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-12 hidden md:block">
                <div className="text-[9px] font-mono text-gray-700 uppercase tracking-[0.6em] opacity-40 [writing-mode:vertical-lr] rotate-180">
                    VERSION_v1.3.4
                </div>
            </div>

        </div>
    );
};

export default Home;
