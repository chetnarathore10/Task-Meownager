import React from 'react';
import IssueRow from './IssueRow';
import { Plus, Play, Search, User } from 'lucide-react';
import { useWorkItem } from '../../context/WorkItemContext';

const BacklogSection = ({
    issues,
    onStatusChange,
    onIssueClick,
    onStartSprint,
    searchQuery = '',
    onSearchChange,
    showMyIssues = false,
    onToggleMyIssues,
    currentUserId
}) => {
    const { openModal } = useWorkItem();
    return (
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 shadow-xl overflow-visible">
            {/* Backlog Header */}
            <div className="px-6 py-4 border-b border-slate-700 bg-slate-900/50">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                        <h2 className="text-lg font-black text-slate-100 tracking-tight uppercase">Tangles</h2>
                        <span className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-xs font-black uppercase tracking-widest">
                            {issues.length} {issues.length === 1 ? 'task' : 'tasks'}
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onStartSprint}
                            className="
                inline-flex items-center gap-2 px-4 py-2 
                bg-gradient-to-r from-orange-500 to-pink-600 
                text-white text-sm font-black rounded-xl
                hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-0.5
                transition-all duration-200 ease-out uppercase tracking-widest
                focus:outline-none
              "
                        >
                            <Play className="w-4 h-4" />
                            Start Pounce
                        </button>
                    </div>
                </div>

                {/* Search and Filter Bar */}
                <div className="flex items-center gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input
                            type="text"
                            placeholder="Search tasks for your clowder..."
                            className="w-full pl-9 pr-4 py-2.5 text-sm text-slate-200 bg-slate-900/50 border border-slate-700 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-slate-600"
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={onToggleMyIssues}
                        className={`
                            inline-flex items-center gap-2 px-4 py-2.5 text-sm font-black rounded-xl
                            transition-all duration-200 uppercase tracking-widest
                            ${showMyIssues
                                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                                : 'bg-slate-900/50 text-slate-400 border border-slate-700 hover:border-orange-500 hover:text-orange-400'
                            }
                        `}
                        title="Show only tasks assigned to me"
                    >
                        <User size={16} />
                        My Tasks
                    </button>
                </div>
            </div>

            {/* Backlog Issues */}
            <div className="p-4 space-y-2">
                {issues.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-4">No items in territory</p>
                        <button
                            onClick={openModal}
                            className="
                inline-flex items-center gap-2 px-6 py-2.5 
                bg-slate-900/50 border-2 border-dashed border-slate-700
                text-slate-400 text-sm font-bold rounded-xl
                hover:border-orange-500 hover:text-orange-400
                transition-all duration-200 uppercase tracking-widest
              "
                        >
                            <Plus className="w-4 h-4" />
                            Mark your first task
                        </button>
                    </div>
                ) : (
                    <>
                        {issues.map((issue) => (
                            <IssueRow
                                key={issue.id}
                                issue={issue}
                                onStatusChange={onStatusChange}
                                onClick={() => onIssueClick && onIssueClick(issue)}
                            />
                        ))}

                        {/* Create Issue CTA */}
                        <button
                            onClick={openModal}
                            className="
                w-full mt-4 px-4 py-4 
                bg-slate-900/30 border-2 border-dashed border-slate-700
                text-slate-500 text-sm font-bold rounded-xl
                hover:border-orange-500 hover:bg-orange-500/5 hover:text-orange-400
                transition-all duration-200
                flex items-center justify-center gap-2 uppercase tracking-widest
              "
                        >
                            <Plus className="w-4 h-4" />
                            New Task
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default BacklogSection;
