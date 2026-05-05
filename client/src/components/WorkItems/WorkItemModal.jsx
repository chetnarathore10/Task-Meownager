import React, { useEffect } from 'react';
import { X, Cat, Target, Zap } from 'lucide-react';

const WorkItemModal = ({ isOpen, onClose, children, title = "New Hunt" }) => {
    // Prevent scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex justify-end overflow-hidden">
            {/* Backdrop with blur */}
            <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-500 ease-in-out"
                onClick={onClose}
            />

            {/* Slide-over Panel */}
            <div className="relative w-full max-w-2xl bg-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-l border-slate-700 h-full flex flex-col transform transition-transform duration-500 ease-in-out animate-in slide-in-from-right">
                
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>

                {/* Header */}
                <div className="relative z-10 px-8 py-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/80 backdrop-blur-md">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                            <Cat className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black text-slate-100 tracking-tight uppercase">{title}</h2>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Territory</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 transition-all border border-transparent hover:border-slate-700">
                            <Zap className="w-5 h-5" />
                        </button>
                        <button 
                            onClick={onClose}
                            className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-xl text-slate-400 transition-all border border-transparent hover:border-red-500/20"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 flex-1 overflow-y-auto p-8 custom-scrollbar">
                    {children}
                </div>

                {/* Footer / Quick Stats */}
                <div className="relative z-10 px-8 py-4 border-t border-slate-800 bg-slate-900/80 backdrop-blur-md flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</span>
                            <span className="text-xs font-bold text-slate-200">Draft Mode</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Security</span>
                            <span className="text-xs font-bold text-slate-200">Encrypted</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Target className="w-4 h-4 text-orange-500 opacity-50" />
                        <Cat className="w-4 h-4 text-pink-500 opacity-50" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorkItemModal;

