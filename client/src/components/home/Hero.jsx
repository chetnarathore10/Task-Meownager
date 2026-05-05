import React from 'react';

const Hero = () => {
    return (
        <section className="pt-32 pb-24 relative overflow-hidden bg-slate-900 text-white" id="home">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-75"></div>
            </div>

            <div className="max-w-7xl mx-auto px-8 flex flex-col items-center text-center relative z-10">
                <div className="inline-block px-4 py-1.5 rounded-full border border-orange-400/30 bg-orange-500/10 text-orange-300 font-semibold text-sm mb-8">
                    The Purr-fect Workflow Management
                </div>
                
                <h1 className="text-6xl md:text-7xl font-black leading-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 mb-6">
                    Herd Your <br />
                    Hunts & Clowders
                </h1>

                <p className="text-xl text-slate-300 max-w-2xl mb-12 font-medium">
                    A centralized territory for high-performance clowders. Untangle tasks, deploy hunts, and dominate your territories in real-time.
                </p>

                <div className="flex gap-4 mb-20 flex-wrap justify-center">
                    <a href="/register" className="bg-gradient-to-r from-orange-500 to-pink-600 text-white px-8 py-3.5 rounded-xl font-bold text-lg shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-1 transition-all">
                        Join the Clowder
                    </a>
                    <a href="/login" className="bg-slate-800 text-white border border-slate-700 px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-slate-700 transition-all">
                        Cat Login
                    </a>
                </div>

                {/* Dashboard Mockup */}
                <div className="w-full max-w-5xl bg-slate-800/50 backdrop-blur-xl rounded-2xl flex overflow-hidden border border-slate-700 shadow-2xl">
                    <div className="w-64 bg-slate-900/50 border-r border-slate-700 p-6 hidden sm:flex flex-col gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">M</div>
                            <div>
                                <div className="font-bold text-slate-200 leading-tight">Meownager</div>
                                <div className="text-xs text-slate-400">Command Center</div>
                            </div>
                        </div>
                        <nav className="flex flex-col gap-2">
                            <div className="text-sm font-semibold text-orange-400 bg-orange-500/10 px-4 py-2.5 rounded-lg">Active Territories</div>
                            <div className="text-sm font-medium text-slate-400 hover:text-slate-200 px-4 py-2.5 rounded-lg transition-colors">Clowders</div>
                            <div className="text-sm font-medium text-slate-400 hover:text-slate-200 px-4 py-2.5 rounded-lg transition-colors">Hunt Logs</div>
                            <div className="text-sm font-medium text-slate-400 hover:text-slate-200 px-4 py-2.5 rounded-lg transition-colors">Cat-alog</div>
                        </nav>
                    </div>

                    <div className="flex-1 p-8">
                        <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-700">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-200 mb-1">Midnight Hunt</h3>
                                <div className="text-sm text-slate-400">Untangling 4 active tasks</div>
                            </div>
                            <div className="flex -space-x-3">
                                <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-orange-500 flex items-center justify-center font-bold text-xs text-white">C1</div>
                                <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-pink-500 flex items-center justify-center font-bold text-xs text-white">C2</div>
                                <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-purple-500 flex items-center justify-center font-bold text-xs text-white">C3</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                            {[1, 2, 3].map((col) => (
                                <div key={col} className="flex flex-col gap-4">
                                    <div className="flex items-center justify-between">
                                        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{col === 1 ? 'Napping' : col === 2 ? 'Hunting' : 'Purring'}</div>
                                        <div className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded-md font-bold">2</div>
                                    </div>
                                    <div className="bg-slate-700/30 border border-slate-600/50 rounded-xl p-4 hover:border-orange-500/50 transition-colors">
                                        <div className="text-xs font-bold text-orange-400 mb-2">TM-{col}01</div>
                                        <div className="text-sm font-medium text-slate-200 mb-4">Initialize scratching post protocol in Territory {col}</div>
                                        <div className="flex justify-between items-center">
                                            <div className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">Tangle</div>
                                            <div className="w-6 h-6 rounded-full bg-slate-600"></div>
                                        </div>
                                    </div>
                                    <div className="bg-slate-700/30 border border-slate-600/50 rounded-xl p-4 hover:border-orange-500/50 transition-colors">
                                        <div className="text-xs font-bold text-pink-400 mb-2">TM-{col}02</div>
                                        <div className="text-sm font-medium text-slate-200 mb-4">Untangle red yarn for Clowder Alpha</div>
                                        <div className="flex justify-between items-center">
                                            <div className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">Tangle</div>
                                            <div className="w-6 h-6 rounded-full bg-slate-600"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
