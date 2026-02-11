import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ViewportHUD = () => {
    const [frame, setFrame] = useState(1);

    useEffect(() => {
        const interval = setInterval(() => {
            setFrame(prev => (prev % 240) + 1);
        }, 41); // Roughly 24fps
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute inset-0 z-20 pointer-events-none p-4 font-mono select-none overflow-hidden">
            {/* Top Left: Context Path */}
            <div className="absolute top-24 left-8 text-[10px] flex items-center gap-2">
                <span className="text-gray-500">obj</span>
                <span className="text-gray-700">/</span>
                <span className="text-weta-accent bg-weta-accent/10 px-1 rounded-sm">simulation_geo</span>
                <span className="text-gray-700">/</span>
                <span className="text-gray-400">pyro_solver_main</span>
            </div>

            {/* Top Right: Viewport Mode */}
            <div className="absolute top-24 right-8 text-right">
                <div className="text-[10px] text-gray-500 uppercase tracking-widest">Perspective</div>
                <div className="text-[9px] text-weta-accent/60">FPS: 23.98 (REALTIME)</div>
            </div>

            {/* Bottom Left: Data Monitor */}
            <div className="absolute bottom-12 left-8 space-y-1">
                <div className="flex gap-4 text-[9px] text-gray-400 border-b border-white/10 pb-1">
                    <span>Points: 4,204,182</span>
                    <span>Prims: 1,842,001</span>
                    <span>Memory: 12.4 GB</span>
                </div>
                <div className="flex gap-2">
                    <div className="w-1 h-3 bg-red-500/40"></div>
                    <div className="w-1 h-3 bg-green-500/40"></div>
                    <div className="w-1 h-3 bg-blue-500/40"></div>
                    <span className="text-[8px] text-gray-600 uppercase">Buffer Active</span>
                </div>
            </div>

            {/* Bottom Center: Timeline */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[80%] max-w-4xl">
                <div className="h-1 bg-white/5 relative mb-2">
                    {/* Tick marks */}
                    {[0, 25, 50, 75, 100].map(tick => (
                        <div key={tick} className="absolute h-2 w-[1px] bg-white/20 top-0" style={{ left: `${tick}%` }}></div>
                    ))}
                    {/* Playhead */}
                    <div
                        className="absolute -top-1 w-[2px] h-4 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,1)] transition-all duration-75"
                        style={{ left: `${(frame / 240) * 100}%` }}
                    >
                        <div className="absolute -top-4 -left-3 bg-blue-500 text-black text-[9px] px-1 font-bold rounded-sm tabular-nums">
                            {frame}
                        </div>
                    </div>
                </div>
                <div className="flex justify-between text-[8px] text-gray-600 font-bold">
                    <span>1</span>
                    <span>240</span>
                </div>
            </div>

            {/* Compass / Orientation */}
            <div className="absolute bottom-12 right-12 w-12 h-12 border border-white/5 rounded-full flex items-center justify-center">
                <div className="relative w-full h-full">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[8px] text-red-500">Y</div>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[8px] text-green-500">X</div>
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-6 bg-gradient-to-t from-blue-500 to-transparent rotate-45"></div>
                </div>
            </div>
        </div>
    );
};

export default ViewportHUD;
