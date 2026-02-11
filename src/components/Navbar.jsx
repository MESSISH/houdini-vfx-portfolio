import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Activity, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { playSound } from '../utils/sounds';
import logo from '../assets/34studios.svg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [nps, setNps] = useState(1240);
    const location = useLocation();

    // High-tech dynamic counter
    useEffect(() => {
        const interval = setInterval(() => {
            setNps(prev => prev + Math.floor(Math.random() * 40 - 20));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    // Handle scroll for glassmorphism effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Work', path: '/work' },
        { name: 'HDA Lab', path: '/hda-lab' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled
                ? 'py-3 bg-black/70 backdrop-blur-xl border-b border-white/10 shadow-2xl'
                : 'py-6 bg-transparent border-b border-transparent'
                }`}>
                {/* Desktop Navbar */}
                <div className="hidden md:flex max-w-[1800px] mx-auto px-10 items-center justify-between">

                    {/* LEFT: Navigation */}
                    <div className="flex items-center space-x-12 w-1/3">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                onMouseEnter={() => playSound('hover')}
                                onClick={() => playSound('click')}
                                className={({ isActive }) =>
                                    `text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 relative group py-2 px-1 ${isActive ? 'text-weta-accent' : 'text-gray-300 hover:text-white'
                                    }`
                                }
                            >
                                {link.name}
                                <span className={`absolute bottom-0 left-0 h-[1px] bg-weta-accent transition-all duration-300 ${isScrolled ? 'w-0 group-hover:w-full' : 'w-0'}`}></span>
                            </NavLink>
                        ))}
                    </div>

                    {/* CENTER: Logo */}
                    <div className="flex justify-center w-1/3">
                        <NavLink
                            to="/"
                            onClick={() => playSound('click')}
                            className="group"
                        >
                            <img
                                src={logo}
                                alt="34 STUDIOS"
                                className={`transition-all duration-500 group-hover:scale-105 ${isScrolled ? 'h-10' : 'h-16'} w-auto object-contain`}
                            />
                        </NavLink>
                    </div>

                    {/* RIGHT: Technical Metadata */}
                    <div className="flex items-center justify-end space-x-10 w-1/3 text-[10px] font-mono text-gray-500 uppercase tracking-widest overflow-hidden">
                        <div className="flex items-center gap-2 group cursor-default">
                            <Globe size={12} className="text-weta-accent group-hover:rotate-12 transition-transform" />
                            <span className="group-hover:text-gray-300 transition-colors">MAD_VFX_HQ</span>
                        </div>
                        <div className={`hidden lg:flex items-center gap-4 transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-40'}`}>
                            <div className="flex flex-col items-end">
                                <div className="flex items-center gap-2 text-[8px] text-zinc-600">
                                    <ShieldCheck size={10} className="text-green-500/50" />
                                    <span>ENCRYPTED_LINK_v4.2</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Activity size={10} className="text-blue-500 animate-pulse" />
                                    <span className="text-zinc-500 tabular-nums">PROCESSING: {nps} NPS</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Navbar Overlay (Simple fix for mobile toggle) */}
                <div className="md:hidden flex items-center justify-between px-6 -mt-2">
                    <NavLink to="/" onClick={() => playSound('click')}>
                        <img src={logo} alt="34 STUDIOS" className="h-10 w-auto" />
                    </NavLink>
                    <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
                        exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                        className="fixed inset-0 bg-black/90 z-[110] flex items-center justify-center"
                    >
                        <button onClick={() => setIsOpen(false)} className="absolute top-10 right-10 text-white">
                            <X size={32} />
                        </button>
                        <div className="flex flex-col items-center space-y-10">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="text-4xl font-bold uppercase tracking-tighter text-white hover:text-weta-accent transition-colors"
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
