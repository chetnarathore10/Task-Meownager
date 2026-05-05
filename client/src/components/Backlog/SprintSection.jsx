import { Calendar, PawPrint } from 'lucide-react';
import IssueRow from './IssueRow';

const PounceSection = ({ sprint, onStatusChange, onIssueClick }) => {
    if (!sprint || !sprint.issues || sprint.issues.length === 0) {
        return (
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 p-8 text-center">
                <p className="text-slate-400 text-sm font-medium">No active pounce</p>
            </div>
        );
    }

    return (
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 shadow-xl overflow-visible">
            {/* Pounce Header */}
            <div className="px-6 py-4 border-b border-slate-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                            <PawPrint className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-slate-100 tracking-tight">{sprint.name}</h2>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {sprint.startDate} – {sprint.endDate}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-full text-xs font-black uppercase tracking-widest">
                            {sprint.issues.length} {sprint.issues.length === 1 ? 'task' : 'tasks'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Pounce Issues */}
            <div className="p-4 space-y-2">
                {sprint.issues.map((issue) => (
                    <IssueRow
                        key={issue.id}
                        issue={issue}
                        onStatusChange={onStatusChange}
                        onClick={() => onIssueClick && onIssueClick(issue)}
                    />
                ))}
            </div>
        </div>
    );
};

export default PounceSection;
