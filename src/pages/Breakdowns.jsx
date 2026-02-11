import React from 'react';
import { motion } from 'framer-motion';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

const BreakdownItem = ({ title, beforeImg, afterImg, description }) => {
    return (
        <div className="mb-32 last:mb-0">
            <div className="flex flex-col lg:flex-row gap-8 lg:items-end justify-between mb-8">
                <div>
                    <h3 className="text-3xl font-bold text-white mb-2">{title}</h3>
                    <div className="h-1 w-20 bg-weta-accent mb-4"></div>
                </div>
                <p className="text-gray-400 max-w-lg text-lg text-right lg:text-left">{description}</p>
            </div>

            <div className="w-full shadow-2xl rounded-sm overflow-hidden">
                <BeforeAfterSlider
                    beforeImage={beforeImg}
                    afterImage={afterImg}
                    labelBefore="SIMULATION / WIRE"
                    labelAfter="FINAL COMP"
                />
            </div>
        </div>
    );
};

const Breakdowns = () => {
    return (
        <div className="pt-32 pb-20 px-4 min-h-screen">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-16 tracking-tighter">TECHNICAL <span className="text-stroke text-white/20">DEEP DIVE</span></h1>

                    <BreakdownItem
                        title="Creature FX: Dragon Breath"
                        description="High-density pyro simulation driven by animated geometry. Voxel up-resing for close-up details."
                        // Using Unsplash placeholders for demo
                        beforeImg="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop" // Wireframe-ish / Dark
                        afterImg="https://images.unsplash.com/photo-1615799998603-7c6270a45196?q=80&w=2804&auto=format&fit=crop" // Fire / Render
                    />

                    <BreakdownItem
                        title="Fluid Dynamics: Storm Surge"
                        description="Large scale ocean simulation interacting with rigid bodies. White water generation based on vorticity and curvature."
                        beforeImg="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2574&auto=format&fit=crop" // Dark stormy background
                        afterImg="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=2652&auto=format&fit=crop" // Ocean render
                    />
                </motion.div>
            </div>
        </div>
    );
};

export default Breakdowns;
