import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Eye } from 'lucide-react';

const ThemeSwitcher = () => {
    const { mode, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2.5 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-orange-400 transition-all border border-transparent hover:border-slate-700 group"
            title={mode === 'light' ? 'NIGHT VISION ON' : 'DAYLIGHT ON'}
        >
            {mode === 'light' ? (
                <Eye className="w-4.5 h-4.5 group-hover:animate-pulse" />
            ) : (
                <Sun className="w-4.5 h-4.5 group-hover:rotate-90 transition-transform" />
            )}
        </button>
    );
};

export default ThemeSwitcher;
