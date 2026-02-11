import { Howl } from 'howler';

// Wrap Howl instantiation to be safer
const createSound = (url, options = {}) => {
    try {
        return new Howl({
            src: [url],
            html5: options.html5 || false, // Use Web Audio for short UI sounds to fix playback issues
            format: ['mp3'],
            onloaderror: (id, err) => console.warn(`Sound load error for ${url}:`, err),
            onplayerror: (id, err) => {
                console.warn(`Sound play error for ${url}:`, err);
                // If it's a browser autoplay restriction, we might need a user gesture first
            },
            ...options
        });
    } catch (e) {
        console.error(`Failed to create sound for ${url}:`, e);
        return null;
    }
};

export const sounds = {
    hover: createSound('https://assets.mixkit.co/sfx/preview/mixkit-click-release-in-the-video-game-2756.mp3', { volume: 0.05 }),
    click: createSound('https://assets.mixkit.co/sfx/preview/mixkit-modern-technology-select-3124.mp3', { volume: 0.2 }),
    transition: createSound('https://assets.mixkit.co/sfx/preview/mixkit-cinematic-mystery-transition-2298.mp3', { volume: 0.3 }),
    shutter: createSound('https://assets.mixkit.co/sfx/preview/mixkit-camera-shutter-click-1133.mp3', { volume: 0.1 }),
    glitch: createSound('https://assets.mixkit.co/sfx/preview/mixkit-electronic-glitch-interference-2735.mp3', { volume: 0.2 }),
    ambience: createSound('https://assets.mixkit.co/sfx/preview/mixkit-cinematic-space-drone-2401.mp3', {
        loop: true,
        volume: 0.12,
        html5: true // Keep HTML5 for long background drone
    })
};

let ambienceId = null;

export const playSound = (soundName) => {
    const sound = sounds[soundName];
    if (sound && typeof sound.play === 'function') {
        try {
            if (soundName === 'ambience') {
                if (!ambienceId && sound.state() === 'loaded') {
                    ambienceId = sound.play();
                    sound.fade(0, 0.15, 2000, ambienceId);
                } else if (!ambienceId) {
                    // If not loaded yet, try to play anyway, Howler handles queueing
                    ambienceId = sound.play();
                }
            } else {
                sound.play();
            }
        } catch (e) {
            console.warn(`Error playing sound ${soundName}:`, e);
        }
    }
};

export const stopAmbience = () => {
    const sound = sounds.ambience;
    if (sound && ambienceId) {
        try {
            sound.fade(0.15, 0, 1000, ambienceId);
            setTimeout(() => {
                sound.stop(ambienceId);
                ambienceId = null;
            }, 1000);
        } catch (e) {
            console.warn("Error stopping ambience:", e);
        }
    }
};
