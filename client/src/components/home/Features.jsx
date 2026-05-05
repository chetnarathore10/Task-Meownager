import { Target, Shield, Zap, MousePointer2, PawPrint, Compass } from 'lucide-react';

const Features = () => {
    return (
        <section className="py-24 bg-slate-900" id="features">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 mb-4">Feline Capabilities</h2>
                    <div className="flex justify-center gap-1">
                        <span className="w-12 h-1 bg-orange-500 rounded-full"></span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Hunt Objectives */}
                    <div className="bg-slate-800/50 rounded-2xl p-10 border border-slate-700 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-6 border border-orange-500/30">
                            <MousePointer2 className="w-8 h-8 text-orange-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-100 mb-4">Hunt Objectives</h3>
                        <p className="text-slate-400 leading-relaxed mb-8">
                            Track every mouse and yarn ball. Assign tasks to your clowders and monitor real-time completion status across all active territories.
                        </p>
                    </div>

                    {/* Territory Control */}
                    <div className="bg-slate-800/50 rounded-2xl p-10 border border-slate-700 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-6 border border-pink-500/30">
                            <Compass className="w-8 h-8 text-pink-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-100 mb-4">Territory Control</h3>
                        <p className="text-slate-400 leading-relaxed mb-8">
                            Establish secure perimeters for your kittens. Restrict access and manage clearances for specialized clowders and lead hunters.
                        </p>
                    </div>

                    {/* Feline Agility */}
                    <div className="bg-slate-800/50 rounded-2xl p-10 border border-slate-700 flex flex-col items-center text-center shadow-lg hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6 border border-purple-500/30">
                            <Zap className="w-8 h-8 text-purple-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-100 mb-4">Feline Agility</h3>
                        <p className="text-slate-400 leading-relaxed mb-8">
                            Execute hunts at lightning speed. Use dynamic workflows to adapt to changing environments and neutralize any distractions.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
