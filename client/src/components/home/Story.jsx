import { Shield, PawPrint, Target } from 'lucide-react';

const Story = () => {
    return (
        <section className="py-32 bg-slate-900 border-t border-slate-800" id="about">
            <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="flex flex-col items-start">
                    <div className="bg-orange-500/10 text-orange-400 text-xs font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest border border-orange-500/20">Meownager Intelligence</div>
                    <h2 className="text-5xl font-black text-slate-100 leading-tight mb-8 tracking-tight">
                        Built For Elite <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400">Feline Clowders</span>
                    </h2>
                    <p className="text-lg text-slate-400 leading-relaxed mb-6 font-medium text-left">
                        Task Meownager is the centralized command territory for coordinating high-stakes hunts. Establish secure territories, deploy clowders, and untangle tasks in a high-fidelity environment.
                    </p>
                    <p className="text-lg text-slate-400 leading-relaxed mb-10 font-medium text-left">
                        Our feline-first infrastructure ensures absolute yarn integrity and zero-latency communication across all scratching posts.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm">
                            <Shield className="w-5 h-5" />
                            <span className="uppercase tracking-wider">Secure Perimeter</span>
                        </div>
                        <div className="flex items-center gap-2 text-pink-400 font-bold text-sm">
                            <PawPrint className="w-5 h-5" />
                            <span className="uppercase tracking-wider">Elite Pouncing</span>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="bg-slate-800/50 p-10 rounded-2xl border border-slate-700 shadow-2xl flex flex-col gap-8 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
                        <div className="flex gap-6 items-start relative z-10 text-left">
                            <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 font-black text-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(249,115,22,0.3)]">01</div>
                            <div className="flex flex-col gap-1">
                                <h4 className="text-lg font-bold text-slate-200">Territory Marking</h4>
                                <p className="text-sm text-slate-400 leading-relaxed">Establish secure territories for your hunts and assign clearance levels to active personnel.</p>
                            </div>
                        </div>
                        <div className="flex gap-6 items-start relative z-10 text-left">
                            <div className="w-12 h-12 rounded-xl bg-pink-500/20 border border-pink-500/40 text-pink-400 font-black text-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(236,72,153,0.3)]">02</div>
                            <div className="flex flex-col gap-1">
                                <h4 className="text-lg font-bold text-slate-200">Hunt Oversight</h4>
                                <p className="text-sm text-slate-400 leading-relaxed">Track progress dynamically via our secure cat-dashboard. Assign tasks directly to clowder leads.</p>
                            </div>
                        </div>
                        <div className="flex gap-6 items-start relative z-10 text-left">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-400 font-black text-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.3)]">03</div>
                            <div className="flex flex-col gap-1">
                                <h4 className="text-lg font-bold text-slate-200">Real-Time Yarn Intel</h4>
                                <p className="text-sm text-slate-400 leading-relaxed">Receive instant updates on task status, clowder movement, and hunt completion rates.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Story;
