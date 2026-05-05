import React from 'react';
import StatusDropdown from './StatusDropdown';

const TaskRow = ({ issue, onClick, onStatusChange }) => {
    return (
        <div
            onClick={onClick}
            className="
        group relative flex items-center gap-4 px-4 py-3
        bg-slate-900/40 border border-slate-700/50 rounded-xl
        hover:border-orange-500/50 hover:bg-slate-900/60 hover:shadow-xl hover:shadow-orange-500/5
        transition-all duration-200 ease-out cursor-pointer
      "
        >
            {/* Task Type Label */}
            <div className="flex-shrink-0">
                <span
                    className="px-2 py-0.5 text-[10px] font-black rounded text-white truncate max-w-[120px] inline-block uppercase tracking-wider"
                    style={{ backgroundColor: issue.issue_type.color || '#6B7280' }}
                    title={issue.issue_type.name}
                >
                    {issue.issue_type.name}
                </span>
            </div>

            {/* Task ID */}
            <div className="flex-shrink-0">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    {issue.issue_number}
                </span>
            </div>

            {/* Task Title */}
            <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-300 truncate group-hover:text-orange-400 transition-colors">
                    {issue.title}
                </h4>
            </div>

            {/* Priority Indicator */}
            <div className="flex-shrink-0">
                <div
                    className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                    style={{ backgroundColor: issue.priority.color || '#6B7280' }}
                    title={issue.priority.name}
                />
            </div>

            {/* Assignee Avatar */}
            <div className="flex-shrink-0">
                {issue.assignee ? (
                    <div
                        className="w-7 h-7 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-[10px] font-black text-orange-400 shadow-sm"
                        title={issue.assignee.name}
                    >
                        {issue.assignee.name.charAt(0).toUpperCase()}
                    </div>
                ) : (
                    <div
                        className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] text-slate-500 shadow-sm"
                        title="No Hunter"
                    >
                        ?
                    </div>
                )}
            </div>

            {/* Status Dropdown */}
            <div className="flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                <StatusDropdown
                    issueId={issue.id}
                    currentStatus={issue.status}
                    onChange={onStatusChange}
                />
            </div>
        </div>
    );
};

export default TaskRow;
