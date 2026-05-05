import { Twitter, Linkedin, Cat } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-16 pb-10 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
            <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10 mb-10">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="bg-gradient-to-br from-orange-500 to-pink-600 p-2 rounded-xl shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                            <Cat className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-black text-2xl tracking-widest text-slate-100 uppercase">Task Meownager</span>
                    </div>

                    <div className="flex flex-wrap justify-center gap-8">
                        <a href="#" className="text-xs font-bold text-slate-500 tracking-widest hover:text-orange-400 uppercase transition-colors">Framework</a>
                        <a href="#" className="text-xs font-bold text-slate-500 tracking-widest hover:text-orange-400 uppercase transition-colors">Encryption</a>
                        <a href="#" className="text-xs font-bold text-slate-500 tracking-widest hover:text-orange-400 uppercase transition-colors">Intel</a>
                        <a href="#" className="text-xs font-bold text-slate-500 tracking-widest hover:text-orange-400 uppercase transition-colors">Directives</a>
                    </div>

                    <div className="flex gap-4">
                        <a href="#" className="text-slate-500 hover:text-orange-400 transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-slate-500 hover:text-orange-400 transition-colors"><Linkedin size={20} /></a>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-800 text-center lg:text-right">
                    <p className="text-xs font-bold text-slate-600 tracking-widest">© 2026 MEOWNAGER SYSTEMS</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
