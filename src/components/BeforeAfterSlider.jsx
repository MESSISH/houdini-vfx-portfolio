import React, { useState, useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { MoveHorizontal, Layers } from 'lucide-react';

const BeforeAfterSlider = ({ beforeImage, afterImage, labelBefore = "Before", labelAfter = "After" }) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef(null);

    const handleMove = (clientX) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percentage = (x / rect.width) * 100;
        setSliderPosition(percentage);
    };

    const onMouseMove = (e) => {
        // if (!isDragging) return; // Uncomment to require drag, currently hover/drag hybrid is nice for VFX
        handleMove(e.clientX);
    };

    const onTouchMove = (e) => {
        handleMove(e.touches[0].clientX);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-video group overflow-hidden select-none cursor-crosshair border border-white/10 bg-black"
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
        >
            {/* After Image (Background) */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${afterImage})` }}
            >
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 text-xs font-mono uppercase tracking-widest text-white border border-white/20">
                    {labelAfter}
                </div>
            </div>

            {/* Before Image (Clipped) */}
            <div
                className="absolute inset-0 bg-cover bg-center border-r-2 border-weta-accent shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                style={{
                    backgroundImage: `url(${beforeImage})`,
                    clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
                }}
            >
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 text-xs font-mono uppercase tracking-widest text-weta-accent border border-weta-accent/50">
                    {labelBefore}
                </div>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute inset-y-0"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 -left-4 w-8 h-8 -mt-4 bg-weta-accent rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.8)] z-10">
                    <MoveHorizontal size={16} className="text-black" />
                </div>
            </div>

            {/* Instructions Hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <Layers size={12} className="inline mr-2" />
                DRAG TO COMPARE
            </div>
        </div>
    );
};

export default BeforeAfterSlider;
