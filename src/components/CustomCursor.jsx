import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';

const CustomCursor = ({ isXray }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const isVisibleRef = useRef(false);

    // Core position values
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    useEffect(() => {
        const root = document.documentElement;
        const media = window.matchMedia('(hover: hover) and (pointer: fine)');

        const setVisibility = (next) => {
            if (isVisibleRef.current === next) return;
            isVisibleRef.current = next;
            setIsVisible(next);
            root.classList.toggle('cursor-hidden', next);
        };

        const handleMediaChange = (e) => {
            setVisibility(e.matches);
        };

        // Initial visibility based on input capability
        setVisibility(media.matches);

        if (typeof media.addEventListener === 'function') {
            media.addEventListener('change', handleMediaChange);
        } else if (typeof media.addListener === 'function') {
            media.addListener(handleMediaChange);
        }

        const handlePointerMove = (e) => {
            const pointerType = e.pointerType || 'mouse';
            if (pointerType === 'mouse') {
                setVisibility(true);
                // Set raw values immediately for zero latency
                mouseX.set(e.clientX);
                mouseY.set(e.clientY);
            } else {
                setVisibility(false);
            }
        };

        const handleMouseMove = (e) => {
            setVisibility(true);
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleOver = (e) => {
            const target = e.target;
            if (target && typeof target.closest === 'function') {
                const isClickable = target.closest('a, button, input, textarea, select, [role="button"]');
                setIsHovered(!!isClickable);
            }
        };

        if ('PointerEvent' in window) {
            window.addEventListener('pointermove', handlePointerMove, { passive: true });
        } else {
            window.addEventListener('mousemove', handleMouseMove, { passive: true });
        }
        window.addEventListener('mouseover', handleOver, { passive: true });

        return () => {
            if ('PointerEvent' in window) {
                window.removeEventListener('pointermove', handlePointerMove);
            } else {
                window.removeEventListener('mousemove', handleMouseMove);
            }
            window.removeEventListener('mouseover', handleOver);
            if (typeof media.removeEventListener === 'function') {
                media.removeEventListener('change', handleMediaChange);
            } else if (typeof media.removeListener === 'function') {
                media.removeListener(handleMediaChange);
            }
            root.classList.remove('cursor-hidden');
            isVisibleRef.current = false;
        };
    }, [mouseX, mouseY]);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[100000]">
            <motion.div
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                className="absolute top-0 left-0 flex items-center justify-center pointer-events-none"
            >
                {/* 
                    The X-RAY Shell 
                    Using mix-blend-difference on a pure white element 
                    guarantees it will always be visible by inverting the content below.
                */}
                <motion.div
                    animate={{
                        width: isHovered ? 48 : 32,
                        height: isHovered ? 48 : 32,
                        borderRadius: isXray ? 0 : 999,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    className="relative border-2 border-white mix-blend-difference flex items-center justify-center pointer-events-none"
                >
                    {/* The Center Point */}
                    <div className="w-1.5 h-1.5 rounded-full bg-white mix-blend-difference" />
                </motion.div>
            </motion.div>
        </div>
    );
};

export default CustomCursor;
