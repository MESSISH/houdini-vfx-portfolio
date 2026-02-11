import React from 'react';

const FilmGrain = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden opacity-30">
            {/* Noise overlay */}
            <div className="absolute inset-0 w-full h-full animate-grain">
                <svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'>
                    <filter id='noiseFilter'>
                        <feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch' />
                    </filter>
                    <rect width='100%' height='100%' filter='url(#noiseFilter)' opacity='0.4' />
                </svg>
            </div>
            {/* Vignette */}
            <div className="absolute inset-0 bg-radial-gradient-vignette opacity-80 mix-blend-multiply"></div>

            {/* Scanlines optional */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[1] bg-[length:100%_4px,6px_100%] pointer-events-none"></div>
        </div>
    );
};

export default FilmGrain;
