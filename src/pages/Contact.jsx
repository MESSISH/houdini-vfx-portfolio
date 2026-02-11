import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Instagram, ArrowRight, MapPin, Terminal, Globe, Send } from 'lucide-react';

const Contact = () => {
    const [status, setStatus] = React.useState('idle'); // idle, sending, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        // Mock sending delay
        setTimeout(() => {
            setStatus('success');
            // Reset after 5 seconds
            setTimeout(() => setStatus('idle'), 5000);
        }, 2000);
    };

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen flex flex-col justify-center bg-black">
            {/* Ambient background glow */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-weta-accent/5 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
            </div>

            <div className="max-w-6xl mx-auto w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex flex-col md:flex-row gap-6 items-center md:items-baseline mb-16 px-4">
                        <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-white uppercase">Initialize</h1>
                        <span className="text-weta-accent font-mono text-[10px] tracking-[0.5em] animate-pulse uppercase">//_Contact_Protocol</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                        {/* LEFT: Info Panel with Glassmorphism */}
                        <div className="lg:col-span-6 flex flex-col gap-8">
                            <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-sm shadow-2xl flex flex-col justify-center">
                                <p className="text-lg md:text-xl text-gray-300 mb-12 font-light leading-relaxed">
                                    Currently processing requests for <strong className="text-white">Q3 2026</strong>.
                                    Looking for high-end technical solutions in <span className="text-weta-accent">Pyro</span>, <span className="text-blue-400">Fluids</span> and <span className="text-green-400">Procedural</span> assets.
                                </p>

                                <div className="space-y-8">
                                    <div className="group flex flex-col gap-2 w-full pr-2">
                                        <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest font-space">Direct_Link</span>
                                        <a href="mailto:contact@thirtyfourstudios.com" className="flex items-center gap-3 group w-full whitespace-nowrap">
                                            <span className="text-[min(3.4vw,14px)] xs:text-sm sm:text-lg md:text-xl xl:text-2xl font-bold text-white hover:text-weta-accent transition-colors font-space tracking-tight">
                                                CONTACT@THIRTYFOURSTUDIOS.COM
                                            </span>
                                            <ArrowRight size={14} className="text-white/30 group-hover:translate-x-1 transition-all flex-shrink-0" />
                                        </a>
                                    </div>

                                    <div className="flex items-center gap-3 text-gray-500 font-mono text-[10px] uppercase tracking-widest">
                                        <MapPin size={14} className="text-weta-accent" />
                                        <span>Node_Location: Madrid, Spain</span>
                                    </div>
                                </div>
                            </div>

                            {/* Social Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <SocialCard icon={<Linkedin size={20} />} label="LN" href="#" />
                                <SocialCard icon={<Instagram size={20} />} label="IG" href="https://www.instagram.com/thirtyfourstudios/" />
                            </div>
                        </div>

                        {/* RIGHT: Contact Form with Heavy Glassmorphism */}
                        <div className="lg:col-span-6">
                            <div className="h-full bg-zinc-900/40 backdrop-blur-2xl border border-white/10 p-10 rounded-sm relative overflow-hidden group flex flex-col justify-center">
                                {/* Technical scan line decoration */}
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-weta-accent/20 to-transparent"></div>

                                <form onSubmit={handleSubmit} className="space-y-8 relative z-10 w-full">
                                    <AnimatePresence mode="wait">
                                        {status === 'success' ? (
                                            <motion.div
                                                key="success"
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="h-[350px] flex flex-col items-center justify-center text-center space-y-4"
                                            >
                                                <div className="w-16 h-16 rounded-full border-2 border-green-500 flex items-center justify-center text-green-500 mb-4 animate-bounce">
                                                    <Send size={24} />
                                                </div>
                                                <h3 className="text-2xl font-bold uppercase tracking-widest">Protocol_Complete</h3>
                                                <p className="text-gray-400 font-mono text-xs uppercase tracking-widest px-10">
                                                    Your transmission has been successfully synchronized with our servers. Expect a response within 48h.
                                                </p>
                                                <button
                                                    type="button"
                                                    onClick={() => setStatus('idle')}
                                                    className="mt-8 text-[10px] font-mono text-weta-accent hover:text-white transition-colors"
                                                >
                                                    [SEND_ANOTHER_TRANSMISSION]
                                                </button>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="form"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="space-y-8"
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div className="space-y-2">
                                                        <label className="block text-[10px] font-mono uppercase text-weta-accent/60 tracking-widest">User_Name</label>
                                                        <input
                                                            required
                                                            type="text"
                                                            className="w-full bg-black/40 border-b border-white/10 p-3 text-white focus:border-weta-accent focus:outline-none transition-all placeholder:text-gray-700 font-mono text-sm"
                                                            placeholder="[INPUT_NAME]"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="block text-[10px] font-mono uppercase text-weta-accent/60 tracking-widest">Project_Type</label>
                                                        <select className="w-full bg-black/40 border-b border-white/10 p-3 text-white focus:border-weta-accent focus:outline-none transition-all font-mono text-sm appearance-none">
                                                            <option className="bg-zinc-900 text-white uppercase font-mono">_FILM_VFX</option>
                                                            <option className="bg-zinc-900 text-white uppercase font-mono">_COMMERCIAL</option>
                                                            <option className="bg-zinc-900 text-white uppercase font-mono">_HDA_DEV</option>
                                                            <option className="bg-zinc-900 text-white uppercase font-mono">_CONSULTANCY</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="block text-[10px] font-mono uppercase text-weta-accent/60 tracking-widest">Simulation_Parameters</label>
                                                    <textarea
                                                        required
                                                        rows="5"
                                                        className="w-full bg-black/40 border border-white/10 p-5 text-white focus:border-weta-accent focus:outline-none transition-all placeholder:text-gray-700 font-mono text-sm resize-none"
                                                        placeholder="Describe your VFX requirements..."
                                                    ></textarea>
                                                </div>

                                                <button
                                                    disabled={status === 'sending'}
                                                    className={`group relative w-full bg-transparent border border-white/20 text-white font-black py-4 hover:bg-weta-accent hover:text-black transition-all duration-300 uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-4 overflow-hidden ${status === 'sending' ? 'opacity-50 cursor-wait' : ''}`}
                                                >
                                                    <span className="relative z-10">
                                                        {status === 'sending' ? 'Transmitting_Data...' : 'Transmit_Protocol'}
                                                    </span>
                                                    {status === 'sending' ? (
                                                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin relative z-10"></div>
                                                    ) : (
                                                        <Send size={14} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                    )}
                                                    <div className="absolute inset-0 bg-weta-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </form>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Technical Footer */}
            <div className="max-w-[1800px] mx-auto w-full border-t border-white/5 pt-10 mt-32 flex flex-col md:flex-row justify-between items-start md:items-center px-6 md:px-10 gap-8 text-[9px] font-mono text-gray-700 uppercase tracking-[0.3em] md:tracking-[0.5em] opacity-50 mb-10 md:mb-0">
                <div className="flex flex-wrap items-center gap-4 md:gap-8 w-full md:w-auto">
                    <p>&copy; {new Date().getFullYear()}_THIRTY_FOUR_STUDIOS</p>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 animate-pulse"></div>
                        <span className="whitespace-nowrap">STATUS: UPLINK_ONLINE</span>
                    </div>
                </div>
                <div className="flex flex-wrap gap-6 md:gap-12 text-[8px] md:text-[9px]">
                    <span className="whitespace-nowrap">IP: 192.168.1.34 // STATIC</span>
                    <span className="whitespace-nowrap">PROTO: HTTPS_SECURE</span>
                    <span className="whitespace-nowrap">ENCRYPT: AES_256</span>
                </div>
            </div>
        </div>
    );
};

const SocialCard = ({ icon, label, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center py-6 bg-white/5 border border-white/5 rounded-sm hover:border-weta-accent/40 hover:bg-white/10 transition-all duration-500 group">
        <div className="text-gray-400 group-hover:text-weta-accent group-hover:scale-110 transition-all">
            {icon}
        </div>
        <span className="text-[8px] font-mono text-gray-600 group-hover:text-gray-400 mt-2 uppercase tracking-widest">{label}</span>
    </a>
);

export default Contact;
