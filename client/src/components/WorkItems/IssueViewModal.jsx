import React, { useEffect } from 'react';
import { X, Calendar, Clock, Link as LinkIcon, Cat, Target, Zap, Shield } from 'lucide-react';
import CommentSection from './CommentSection';

const IssueViewModal = ({ isOpen, onClose, task }) => {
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

    if (!isOpen || !task) return null;

    const formatDate = (dateString) => {
        if (!dateString) return 'Undated';
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="fixed inset-0 z-[9999] flex justify-end overflow-hidden">
            {/* Backdrop with blur */}
            <div 
                className="absolute inset-0 bg-slate-900/70 backdrop-blur-md transition-opacity duration-500 ease-in-out"
                onClick={onClose}
            />

            {/* Slide-over Panel */}
            <div className="relative w-full max-w-4xl bg-slate-900 shadow-[0_0_100px_rgba(0,0,0,0.7)] border-l border-slate-700 h-full flex flex-col transform transition-transform duration-500 ease-in-out animate-in slide-in-from-right">
                
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full filter blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/10 rounded-full filter blur-[120px] pointer-events-none"></div>

                {/* Header */}
                <div className="relative z-10 px-8 py-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/90 backdrop-blur-xl">
                    <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/30 group hover:rotate-12 transition-transform">
                            <Cat className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black text-orange-500 bg-orange-500/10 px-2.5 py-1 rounded-md border border-orange-500/20 uppercase tracking-[0.2em]">
                                    Tangle #{task.id.slice(0, 4)}
                                </span>
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                            </div>
                            <h2 className="text-xl font-black text-slate-100 mt-1 uppercase tracking-tight">Tangle intel</h2>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-2.5 hover:bg-slate-800 rounded-xl text-slate-400 transition-all border border-transparent hover:border-slate-700" title="Copy Intel Link">
                            <LinkIcon size={18} />
                        </button>
                        <button 
                            onClick={onClose}
                            className="p-2.5 hover:bg-red-500/10 hover:text-red-500 rounded-xl text-slate-400 transition-all border border-transparent hover:border-red-500/20"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="relative z-10 flex-1 overflow-hidden flex flex-col md:flex-row">
                    
                    {/* Left Column: Description & Comments */}
                    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar border-r border-slate-800/50">
                        <div className="mb-10">
                            <h1 className="text-3xl font-black text-slate-100 mb-8 leading-tight tracking-tight uppercase">
                                {task.title}
                            </h1>
                            
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <Target className="w-4 h-4 text-orange-500" />
                                    <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Briefing</h3>
                                </div>
                                {task.description ? (
                                    <div
                                        className="prose prose-invert prose-orange max-w-none prose-p:text-slate-400 prose-p:leading-relaxed text-sm bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50"
                                        dangerouslySetInnerHTML={{ __html: task.description }}
                                    />
                                ) : (
                                    <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50">
                                        <p className="text-sm text-slate-600 font-bold uppercase tracking-widest italic text-center py-4">No briefing provided.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="pt-10 border-t border-slate-800">
                            <div className="flex items-center gap-2 mb-8">
                                <Zap className="w-4 h-4 text-pink-500" />
                                <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Field Reports</h3>
                            </div>
                            <CommentSection issueId={task.db_id || task.id} />
                        </div>
                    </div>

                    {/* Right Column: Metadata */}
                    <div className="w-full md:w-80 overflow-y-auto p-8 bg-slate-900/50 backdrop-blur-sm custom-scrollbar">
                        <div className="space-y-10">
                            {/* Status */}
                            <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                                    Status
                                </h4>
                                <div className="inline-flex items-center px-4 py-2 rounded-xl bg-orange-500/10 border border-orange-500/20 text-xs font-black text-orange-400 uppercase tracking-widest">
                                    {task.status?.name || 'In Shadows'}
                                </div>
                            </div>

                            {/* Hunter (Assignee) */}
                            <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full"></div>
                                    Primary Hunter
                                </h4>
                                <div className="flex items-center gap-4 group cursor-pointer">
                                    {task.assignee ? (
                                        <>
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center text-xs text-white font-black shadow-lg group-hover:scale-110 transition-transform">
                                                {task.assignee.name.charAt(0)}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate-200 group-hover:text-orange-400 transition-colors">{task.assignee.name}</span>
                                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Clowder</span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-dashed border-slate-600 flex items-center justify-center text-slate-600 font-black">
                                                ?
                                            </div>
                                            <span className="text-sm font-bold text-slate-500 uppercase tracking-widest italic">Roaming Solo</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Threat Level (Priority) */}
                            <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                    Threat Level
                                </h4>
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" style={{ backgroundColor: task.priority?.color || '#9ca3af' }} />
                                    <span className="text-xs font-black text-slate-200 uppercase tracking-widest">{task.priority?.name || 'Nominal'}</span>
                                </div>
                            </div>

                            {/* Logs (Dates) */}
                            <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                    Hunt Logs
                                </h4>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <Clock size={14} className="text-slate-500" />
                                        <div className="flex flex-col">
                                            <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Marked</span>
                                            <span className="text-[11px] font-bold text-slate-300">{formatDate(task.created_at)}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Calendar size={14} className="text-slate-500" />
                                        <div className="flex flex-col">
                                            <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Expiration</span>
                                            <span className="text-[11px] font-bold text-slate-300">{formatDate(task.due_date)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-5 rounded-2xl">
                                <div className="flex items-center gap-2 mb-3">
                                    <Shield className="w-4 h-4 text-orange-500" />
                                    <span className="text-[10px] font-black text-slate-100 uppercase tracking-widest">Security Note</span>
                                </div>
                                <p className="text-[10px] font-bold text-slate-500 leading-relaxed uppercase">This tangle intel is strictly for clowder members only. Unauthorized access is pounced upon.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IssueViewModal;
