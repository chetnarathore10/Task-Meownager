import { Link } from 'react-router-dom';
import { Cat } from 'lucide-react';

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-32 h-32 bg-orange-500 rounded-full filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-32 h-32 bg-pink-500 rounded-full filter blur-3xl animate-pulse delay-700"></div>
            </div>
            
            <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <div className="flex justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/20 group hover:rotate-12 transition-transform duration-300">
                        <Cat className="w-10 h-10" />
                    </div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-black text-slate-100 tracking-tight uppercase">
                    {title}
                </h2>
                <p className="mt-2 text-center text-sm font-medium text-slate-400">
                    {subtitle}
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <div className="bg-slate-800/50 backdrop-blur-xl py-8 px-4 shadow-2xl border border-slate-700 sm:rounded-2xl sm:px-10">
                    {children}
                </div>

                <div className="mt-6 text-center">
                    <Link to="/" className="text-sm font-bold text-slate-500 hover:text-orange-400 flex items-center justify-center gap-1 transition-colors uppercase tracking-widest">
                        ← Back to Territory
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
