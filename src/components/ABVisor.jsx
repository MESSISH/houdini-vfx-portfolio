import React, { useState, useRef, useEffect } from 'react';

const ABVisor = ({ before, after, isVideo = false, labelBefore = "BEFORE", labelAfter = "AFTER" }) => {
    const [sliderPos, setSliderPos] = useState(50);
    const containerRef = useRef(null);
    const videoBeforeRef = useRef(null);
    const videoAfterRef = useRef(null);

    const handleMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const x = (clientX - rect.left) / rect.width;
        setSliderPos(Math.max(0, Math.min(100, x * 100)));
    };

    useEffect(() => {
        if (!isVideo || !videoBeforeRef.current || !videoAfterRef.current) return;
        const v1 = videoBeforeRef.current;
        const v2 = videoAfterRef.current;

        let isSyncing = false;

        const sync = () => {
            if (isSyncing) return;
            // Increased tolerance slightly for smoother playback on high-parallax pages
            if (Math.abs(v1.currentTime - v2.currentTime) > 0.15) {
                isSyncing = true;
                v2.currentTime = v1.currentTime;
                // Brief timeout to prevent seeking loops
                setTimeout(() => { isSyncing = false; }, 50);
            }
        };

        const onPlay = () => {
            v2.currentTime = v1.currentTime;
            v2.play();
        };
        const onPause = () => v2.pause();
        const onSeeking = () => {
            isSyncing = true;
            v2.currentTime = v1.currentTime;
        };
        const onSeeked = () => {
            isSyncing = false;
        };

        v1.addEventListener('play', onPlay);
        v1.addEventListener('pause', onPause);
        v1.addEventListener('seeking', onSeeking);
        v1.addEventListener('seeked', onSeeked);
        v1.addEventListener('timeupdate', sync);

        return () => {
            v1.removeEventListener('play', onPlay);
            v1.removeEventListener('pause', onPause);
            v1.removeEventListener('seeking', onSeeking);
            v1.removeEventListener('seeked', onSeeked);
            v1.removeEventListener('timeupdate', sync);
        };
    }, [isVideo, before, after]);

    const Media = ({ src, refNode, label, isBefore }) => (
        <div className="absolute inset-0 w-full h-full">
            {isVideo ? (
                <video
                    ref={refNode}
                    src={src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                />
            ) : (
                <img src={src} className="w-full h-full object-cover" alt={label} />
            )}
            <div className={`absolute bottom-4 ${isBefore ? 'left-4' : 'right-4'} px-2 py-1 bg-black/60 text-[9px] font-mono uppercase tracking-widest text-white z-20`}>
                {label}
            </div>
        </div>
    );

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-video overflow-hidden border border-white/10 select-none bg-zinc-950"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
        >
            {/* Background - AFTER */}
            <Media src={after} refNode={videoAfterRef} label={labelAfter} isBefore={false} />

            {/* Foreground - BEFORE (Clipped) */}
            <div
                className="absolute inset-0 z-10"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
                <Media src={before} refNode={videoBeforeRef} label={labelBefore} isBefore={true} />
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 z-20 w-[2px] bg-weta-accent cursor-ew-resize"
                style={{ left: `${sliderPos}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-weta-accent border-4 border-black shadow-xl"></div>
            </div>
        </div>
    );
};

export default ABVisor;
