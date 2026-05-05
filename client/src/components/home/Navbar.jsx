import React from 'react';
import { NavLink } from 'react-router-dom';
import { Cat } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full h-20 flex items-center z-[1000] border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-8 w-full flex justify-between items-center">
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="bg-gradient-to-br from-orange-400 to-pink-600 p-2 rounded-xl shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                        <Cat className="h-6 w-6 text-white" />
                    </div>
                    <span className="font-black text-2xl tracking-widest text-slate-100 uppercase">Task Meownager</span>
                </div>

                <div className="hidden md:flex gap-8">
                    <a href="#home" className="font-medium text-sm text-slate-400 hover:text-indigo-400 transition-colors uppercase tracking-wider">Protocol</a>
                    <a href="#features" className="font-medium text-sm text-slate-400 hover:text-indigo-400 transition-colors uppercase tracking-wider">Capabilities</a>
                    <a href="#about" className="font-medium text-sm text-slate-400 hover:text-indigo-400 transition-colors uppercase tracking-wider">Intel</a>
                </div>

                <div className="flex items-center gap-4">
                    <NavLink to="/login" className="font-semibold text-sm text-slate-300 hover:text-white uppercase tracking-wider">Access Terminal</NavLink>
                    <NavLink to="/register" className="bg-slate-800 border border-slate-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-slate-700 hover:border-indigo-500 transition-all uppercase tracking-wider">Initialize</NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
