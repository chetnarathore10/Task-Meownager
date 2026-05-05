import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Cat, Search, Plus, Bell, Settings, LogOut, Zap, Target, Shield, User } from 'lucide-react'
import { useWorkItem } from '../../context/WorkItemContext'
import ThemeSwitcher from '../ThemeSwitcher'

const Navbar = () => {
    const { user, logout } = useAuth()
    const { setIsModalOpen } = useWorkItem()
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
            <nav className="w-full max-w-[1500px] h-14 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl flex items-center justify-between px-6 shadow-2xl shadow-black/50">
                
                {/* Tactical Brand */}
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                        <Cat className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-black text-sm tracking-tight text-slate-100 uppercase">Task Meownager</span>
                        <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Network Secure</span>
                        </div>
                    </div>
                </div>

                {/* Command Center (Search) */}
                <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative group">
                    <div className="absolute left-4 text-slate-500 group-focus-within:text-orange-500 transition-colors">
                        <Search size={16} />
                    </div>
                    <input 
                        type="text" 
                        placeholder="RUN COMMAND OR SEARCH TANGLES..."
                        className="w-full h-10 bg-slate-800/50 border border-slate-700 rounded-xl pl-11 pr-4 text-[10px] font-black text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/20 transition-all uppercase tracking-widest"
                    />
                    <div className="absolute right-3 flex gap-1">
                        <kbd className="px-1.5 py-0.5 bg-slate-700 rounded border border-slate-600 text-[8px] font-black text-slate-400">CMD</kbd>
                        <kbd className="px-1.5 py-0.5 bg-slate-700 rounded border border-slate-600 text-[8px] font-black text-slate-400">K</kbd>
                    </div>
                </div>

                {/* Tactical Actions */}
                <div className="flex items-center gap-3">
                    
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-orange-500/20 active:scale-95"
                    >
                        <Plus size={14} />
                        <span>New Hunt</span>
                    </button>

                    <div className="h-8 w-px bg-slate-700/50 mx-2 hidden sm:block"></div>

                    <div className="flex items-center gap-1.5">
                        <ThemeSwitcher />
                        <button className="p-2.5 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-orange-400 transition-all border border-transparent hover:border-slate-700 relative">
                            <Bell size={18} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full border-2 border-slate-900"></span>
                        </button>
                    </div>

                    {/* Hunter Profile */}
                    <div className="relative">
                        <button 
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className={`flex items-center gap-3 pl-3 pr-1 py-1 rounded-xl border transition-all ${isProfileOpen ? 'bg-slate-800 border-slate-600' : 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800'}`}
                        >
                            <div className="flex flex-col items-end hidden lg:flex">
                                <span className="text-[10px] font-black text-slate-100 uppercase tracking-tight">{user?.name || 'Hunter'}</span>
                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Level 12 Clowder</span>
                            </div>
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 border border-slate-600 flex items-center justify-center text-[10px] font-black text-orange-400 shadow-inner">
                                {user?.name?.charAt(0) || 'H'}
                            </div>
                        </button>

                        {/* Tactical Dropdown */}
                        {isProfileOpen && (
                            <div className="absolute right-0 mt-3 w-56 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl shadow-black overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                                <div className="p-4 border-b border-slate-800 bg-slate-800/30">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 font-black">
                                            {user?.name?.charAt(0) || 'H'}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black text-slate-100 uppercase">{user?.name}</span>
                                            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest truncate max-w-[120px]">{user?.email}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-2">
                                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-800 hover:text-orange-400 rounded-xl transition-all group">
                                        <User size={14} className="group-hover:rotate-12 transition-transform" />
                                        Profile Intel
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-800 hover:text-orange-400 rounded-xl transition-all group">
                                        <Settings size={14} className="group-hover:rotate-12 transition-transform" />
                                        Tactical Config
                                    </button>
                                </div>
                                <div className="p-2 bg-slate-800/20">
                                    <button 
                                        onClick={logout}
                                        className="w-full flex items-center gap-3 px-3 py-2.5 text-[10px] font-black text-red-400 uppercase tracking-widest hover:bg-red-500/10 rounded-xl transition-all group"
                                    >
                                        <LogOut size={14} className="group-hover:-translate-x-1 transition-transform" />
                                        Terminate Session
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar