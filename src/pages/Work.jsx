import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Play, Droplets, Flame, Wind, Sun, Layers, Database, Cpu, ChevronRight, Terminal } from 'lucide-react';
import ABVisor from '../components/ABVisor';
import GlitchText from '../components/GlitchText';

const projects = [
    {
        id: 1,
        title: "Project_Ignis",
        category: "Simulation",
        tags: ["Pyro", "Karma", "VFX"],
        thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1000",
        before: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1000&sat=-100",
        after: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1000",
        description: "High-end large scale fire simulation using custom micro-vorticity solvers.",
        icon: <Flame size={16} />,
        stats: { nodes: 142, memory: "12.4GB", engine: "Karma_XPU" }
    },
    {
        id: 2,
        title: "Maelstrom_Liquid",
        category: "Fluids",
        tags: ["FLIP", "Ocean"],
        thumbnail: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80&w=1000",
        before: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80&w=1000&sat=-100",
        after: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80&w=1000",
        description: "Multi-layered ocean simulation with custom splash and foam solvers.",
        icon: <Droplets size={16} />,
        stats: { nodes: 284, memory: "28.1GB", engine: "Mantra_PBR" }
    },
    {
        id: 3,
        title: "Fracture_Engine",
        category: "Destruction",
        tags: ["RBD", "Bullet"],
        thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1000",
        before: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1000&sat=-100",
        after: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1000",
        description: "Procedural building destruction tool for AAA cinematic pipelines.",
        icon: <Layers size={16} />,
        stats: { nodes: 95, memory: "4.2GB", engine: "Bullet_14.0" }
    },
    {
        id: 4,
        title: "Project_Draconis",
        category: "Simulation",
        tags: ["Muscles", "Vellum", "Creature"],
        thumbnail: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=1000",
        before: "https://videos.pexels.com/video-files/1943483/1943483-hd_1920_1080_25fps.mp4",
        after: "https://videos.pexels.com/video-files/2083915/2083915-hd_1920_1080_25fps.mp4",
        isVideo: true,
        description: "Advanced muscle and skin simulation for high-end creature performance. Real-time topology synchronization with sub-pixel sampling.",
        icon: <Cpu size={16} />,
        stats: { nodes: 512, memory: "42.8GB", engine: "Vellum_Solver" }
    }
];

const Work = () => {
    const [filter, setFilter] = useState('All');
    const [hoveredId, setHoveredId] = useState(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const featuredRef = useRef(null);

    // Parallax Effect for Featured Section
    const { scrollYProgress } = useScroll({
        target: featuredRef,
        offset: ["start end", "end start"]
    });

    // Reduced parallax intensity to prevent "hiding" content
    const visorY = useTransform(scrollYProgress, [0, 1], [0, -60]);
    const textY = useTransform(scrollYProgress, [0, 1], [0, 30]);

    const audioRefs = useRef({});

    useEffect(() => {
        audioRefs.current.transition = new Audio('/sounds/transition.mp3');
        audioRefs.current.click = new Audio('/sounds/click.mp3');
    }, []);

    const playSound = (soundName) => {
        const audio = audioRefs.current[soundName];
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.error("Error playing sound:", e));
        }
    };

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(p => p.category === filter);

    // Scroll Lock for Modal
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedProject]);

    const handleProjectClick = (project) => {
        playSound('transition');
        setSelectedProject(project);
    };

    const featuredProject = projects[3]; // Stable reference

    return (
        <>
            <div className="pt-40 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
                {/* Header Section */}
                <header className="mb-24 px-2">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-4 mb-6"
                    >
                        <div className="w-12 h-[1px] bg-weta-accent"></div>
                        <span className="text-xs font-mono tracking-[0.5em] text-weta-accent uppercase">//_Project_Repository</span>
                    </motion.div>

                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-7xl md:text-[8rem] font-black tracking-tighter text-white uppercase leading-none"
                        >
                            Works<span className="text-zinc-800">.</span>
                        </motion.h1>

                        {/* Navigation Tabs */}
                        <nav className="flex gap-4 border-b border-white/5 pb-2 overflow-x-auto w-full lg:w-auto">
                            {['All', 'Simulation', 'Fluids', 'Destruction'].map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setFilter(cat)}
                                    className={`text-[11px] font-mono tracking-[0.2em] uppercase pb-2 px-4 transition-all duration-300 relative ${filter === cat ? 'text-weta-accent' : 'text-gray-500 hover:text-white'}`}
                                >
                                    {cat}
                                    {filter === cat && (
                                        <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-[1px] bg-weta-accent" />
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>
                </header>

                {/* Featured Comparison Section 1: Dragon Simulation */}
                <motion.section
                    ref={featuredRef}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-56"
                >
                    <div className="flex items-center justify-between mb-8 px-4">
                        <div className="flex items-center gap-3">
                            <Terminal size={14} className="text-weta-accent" />
                            <h2 className="text-[10px] font-mono tracking-[0.5em] text-gray-400 uppercase">//_Featured_Breakdown: {featuredProject.title}</h2>
                        </div>
                        <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest bg-white/5 px-3 py-1.5 border border-white/5">Mode: Muscle_&_FX_Sync</div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">
                        <motion.div
                            style={{ y: visorY, willChange: "transform" }}
                            className="lg:col-span-8 bg-zinc-900 border border-white/5 shadow-3xl overflow-hidden cursor-none relative z-10"
                            onClick={() => handleProjectClick(featuredProject)}
                        >
                            <ABVisor
                                isVideo={featuredProject.isVideo}
                                before={featuredProject.before}
                                after={featuredProject.after}
                                labelBefore="PEOPLE_COORD"
                                labelAfter="VFX_INTERNAL_SYNC"
                            />
                        </motion.div>

                        <motion.div
                            style={{ y: textY, willChange: "transform" }}
                            className="lg:col-span-4 space-y-8 relative z-20"
                        >
                            <div className="space-y-6">
                                <GlitchText
                                    text={featuredProject.title.toUpperCase()}
                                    className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[0.9] tracking-tighter uppercase"
                                />
                                <p className="text-xs text-gray-400 font-light leading-relaxed uppercase tracking-wider border-l border-weta-accent/30 pl-6">
                                    {featuredProject.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white/5 border border-white/5 p-4 group-hover:border-weta-accent/20 transition-colors">
                                    <div className="text-[8px] font-mono text-gray-600 uppercase mb-1">Substeps</div>
                                    <div className="text-xl font-bold text-white tracking-tighter">12_CYCLES</div>
                                </div>
                                <div className="bg-white/5 border border-white/5 p-4 group-hover:border-weta-accent/20 transition-colors">
                                    <div className="text-[8px] font-mono text-gray-600 uppercase mb-1">Solver_X</div>
                                    <div className="text-xl font-bold text-white tracking-tighter">VELLUM_4.0</div>
                                </div>
                            </div>

                            <button
                                onClick={() => handleProjectClick(featuredProject)}
                                className="group relative w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-weta-accent transition-all duration-300 flex items-center justify-center gap-3 active:scale-95"
                            >
                                <Play size={14} fill="currentColor" />
                                <span>INITIALIZE_TRANSITION</span>
                            </button>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24 md:gap-y-32">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onMouseEnter={() => setHoveredId(project.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onClick={() => handleProjectClick(project)}
                            className="group flex flex-col cursor-none active:scale-[0.98] transition-all"
                        >
                            {/* Project Card */}
                            <div className="relative aspect-[16/10] overflow-hidden mb-8 md:mb-10 border border-white/5 bg-zinc-900 shadow-2xl transition-all duration-700 group-hover:border-weta-accent/30">
                                <img
                                    src={project.thumbnail}
                                    alt={project.title}
                                    className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                />

                                {/* Hover Technical Metadata Overlays */}
                                <AnimatePresence>
                                    {hoveredId === project.id && (
                                        <>
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="absolute top-4 left-4 right-4 flex justify-between z-20 pointer-events-none"
                                            >
                                                <div className="flex items-center gap-2 bg-black/80 backdrop-blur-xl px-2 py-1 border border-white/10 rounded-sm">
                                                    <Database size={10} className="text-weta-accent" />
                                                    <span className="text-[8px] font-mono text-gray-300 uppercase leading-none">{project.stats.memory}</span>
                                                </div>
                                                <div className="flex items-center gap-2 bg-black/80 backdrop-blur-xl px-2 py-1 border border-white/10 rounded-sm">
                                                    <Cpu size={10} className="text-blue-400" />
                                                    <span className="text-[8px] font-mono text-gray-300 uppercase leading-none">{project.stats.engine}</span>
                                                </div>
                                            </motion.div>
                                            <motion.div
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: 1 }}
                                                exit={{ scaleX: 0 }}
                                                transition={{ duration: 0.8 }}
                                                className="absolute bottom-0 left-0 h-1 bg-weta-accent z-30 origin-left w-full shadow-[0_0_15px_rgba(30,144,255,0.5)]"
                                            />
                                        </>
                                    )}
                                </AnimatePresence>

                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                                        <Play size={24} className="text-white ml-1" fill="currentColor" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mb-4 px-1">
                                <div className="flex flex-col">
                                    <h3 className="text-2xl md:text-3xl font-black text-white group-hover:text-weta-accent transition-colors tracking-tighter uppercase leading-none mb-2">
                                        {project.title.replace('_', ' ')}
                                    </h3>
                                    <div className="flex gap-3">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-[8px] font-mono text-gray-600 uppercase tracking-widest">#{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="p-3 bg-zinc-900 border border-white/5 rounded-sm text-weta-accent opacity-40 group-hover:opacity-100 group-hover:border-weta-accent/30 transition-all">
                                    {project.icon}
                                </div>
                            </div>

                            <p className="text-gray-500 text-[11px] font-light mt-4 leading-relaxed line-clamp-2 uppercase tracking-wide opacity-60 group-hover:opacity-100 transition-opacity">
                                {project.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Preparation for Final Deliverable / Footer Style */}
                <footer className="mt-56 border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center opacity-30 px-4">
                    <div className="flex items-center gap-6 mb-6 md:mb-0">
                        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-relaxed">
                            // PIPELINE_STABLE: ACEScg_Workflow<br />
                            // CORE_RES: 4096_X_2304
                        </div>
                        <div className="h-8 w-[1px] bg-white/10 hidden md:block"></div>
                        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-relaxed">
                            // DEV: ITSISRAEL<br />
                            // ENGINE: OBSIDIAN_SOLVER<br />
                            // SYSTEM: KINETIC_STABLE_v1.3
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-[9px] font-mono text-gray-600 uppercase tracking-[0.5em]">System_Status: Optimal</span>
                    </div>
                </footer>
            </div>

            {/* Detail Modal - Rendered via Portal to escape parent transforms/filters */}
            {typeof document !== 'undefined' && createPortal(
                <AnimatePresence>
                    {selectedProject && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-4 md:p-12 cursor-none"
                        >
                            <motion.div
                                initial={{ scale: 0.98, opacity: 0, y: 30 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.98, opacity: 0, y: 30 }}
                                onClick={(e) => e.stopPropagation()}
                                className="w-full max-w-[1500px] h-[90vh] bg-zinc-950 border border-white/10 shadow-[0_0_150px_rgba(0,0,0,1)] relative flex flex-col rounded-sm overflow-hidden"
                            >
                                {/* Header / Info Bar */}
                                <div className="flex justify-between items-center p-6 md:px-10 border-b border-white/5 bg-zinc-950/50 backdrop-blur-md z-30">
                                    <div className="flex items-center gap-4">
                                        <div className="w-2 h-2 rounded-full bg-weta-accent animate-pulse"></div>
                                        <span className="text-[10px] font-mono text-zinc-400 tracking-[0.3em] uppercase">ENTITY_ANALYSIS_STABLE_v5.0</span>
                                    </div>
                                    <button
                                        onClick={() => {
                                            playSound('click');
                                            setSelectedProject(null);
                                        }}
                                        className="text-white/40 hover:text-white transition-colors flex items-center gap-3 group"
                                    >
                                        <span className="text-[9px] font-mono uppercase tracking-[0.4em] hidden md:block">Close_Transmission</span>
                                        <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-weta-accent transition-all">
                                            <ChevronRight size={14} className="rotate-180" />
                                        </div>
                                    </button>
                                </div>

                                {/* Scrollable Content Area */}
                                <div className="flex-1 overflow-y-auto p-8 md:p-12 lg:px-20 lg:py-12 scrollbar-hide">
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
                                        {/* Left Side: Large Visor */}
                                        <div className="lg:col-span-8 space-y-10">
                                            <div className="bg-black border border-white/5 aspect-video relative group overflow-hidden shadow-2xl">
                                                <ABVisor
                                                    isVideo={false}
                                                    before={selectedProject.before}
                                                    after={selectedProject.after}
                                                    labelBefore="SIM_WIREFRAME"
                                                    labelAfter="FINAL_RENDER"
                                                />
                                            </div>

                                            <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-10 border-t border-white/5 pt-10">
                                                <div className="space-y-4">
                                                    <div className="text-[10px] font-mono text-weta-accent tracking-widest uppercase">//_SYS_STABILITY</div>
                                                    <div className="space-y-2 opacity-60">
                                                        <div className="flex justify-between text-[8px] font-mono"><span>SOLVER_SYNC</span><span className="text-green-500">_OK</span></div>
                                                        <div className="flex justify-between text-[8px] font-mono"><span>BUFFER_LOAD</span><span className="text-weta-accent">88%</span></div>
                                                    </div>
                                                </div>
                                                <div className="lg:col-span-2">
                                                    <p className="text-[10px] font-mono text-zinc-600 leading-relaxed uppercase">
                                                        Sequence [{selectedProject.title.toUpperCase()}]: Sub-pixel sampling active at 4x rate.
                                                        Topology cached. Peak memory load identified at {selectedProject.stats.memory}.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Side: Info Panel */}
                                        <div className="lg:col-span-4 space-y-12">
                                            <div>
                                                <div className="text-weta-accent/40 font-mono text-[9px] tracking-[0.4em] mb-4 uppercase">//_ENTITY_META</div>
                                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter mb-8 leading-[0.9]">
                                                    {selectedProject.title.replace('_', ' ')}
                                                </h2>
                                                <p className="text-gray-400 text-sm leading-relaxed uppercase tracking-wide font-light border-l border-weta-accent/30 pl-6">
                                                    {selectedProject.description}
                                                </p>
                                            </div>

                                            <div className="space-y-8">
                                                <div className="space-y-4">
                                                    <div className="bg-white/[0.02] p-6 border border-white/5 flex flex-col group hover:bg-white/[0.04] transition-colors">
                                                        <span className="text-[9px] font-mono text-zinc-500 mb-1 uppercase">Node_Index</span>
                                                        <span className="text-2xl font-bold text-white uppercase tracking-tighter">{selectedProject.stats.nodes} pts</span>
                                                    </div>
                                                    <div className="bg-white/[0.02] p-6 border border-white/5 flex flex-col group hover:bg-white/[0.04] transition-colors">
                                                        <span className="text-[9px] font-mono text-zinc-500 mb-1 uppercase">Peak_Memory</span>
                                                        <span className="text-2xl font-bold text-white uppercase tracking-tighter">{selectedProject.stats.memory}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="pt-6">
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedProject.tags.map(tag => (
                                                        <span key={tag} className="text-[8px] font-mono px-3 py-1 bg-white/5 text-zinc-500 border border-white/5 uppercase">#{tag}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
};

export default Work;
