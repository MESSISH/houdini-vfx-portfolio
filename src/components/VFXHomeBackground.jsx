import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Ultra-optimized particle field
const ParticleField = ({ isXray }) => {
    const pointsRef = useRef();
    const count = 800; // Significantly reduced for fluid performance

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 12;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
        }
        return pos;
    }, []);

    useFrame((state) => {
        if (!pointsRef.current) return;
        const time = state.clock.getElapsedTime();
        pointsRef.current.rotation.y = time * 0.02;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={isXray ? 0.04 : 0.015}
                color={isXray ? "#ff9500" : "#00aaff"}
                transparent
                opacity={0.3}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
};

const VFXHomeBackground = ({ isXray }) => {
    return (
        <div className="absolute inset-0 bg-black overflow-hidden pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 60 }}
                dpr={1} // Force standard resolution for maximum FPS
                gl={{
                    antialias: false,
                    alpha: false,
                    stencil: false,
                    depth: false
                }}
            >
                <color attach="background" args={['#000']} />
                {isXray && (
                    <gridHelper
                        args={[20, 20, 0x111111, 0x050505]}
                        rotation={[Math.PI / 2, 0, 0]}
                    />
                )}
                <ParticleField isXray={isXray} />
            </Canvas>
        </div>
    );
};

export default React.memo(VFXHomeBackground);
