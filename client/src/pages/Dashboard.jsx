import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Palette, Smartphone, Megaphone, Code, ChevronRight, Layout, Zap, Target, MessageSquare, Clock, ArrowUpRight, TrendingUp } from 'lucide-react'
import { getForYouData, completeIssue } from '../api'

const Dashboard = () => {
    const { user } = useAuth()
    const [forYouData, setForYouData] = useState({
        spaces: [],
        tasks: [],
        activity_stream: []
    })
    const [loading, setLoading] = useState(true)
    const [taskFilter, setTaskFilter] = useState('active')

    useEffect(() => {
        const fetchForYouData = async () => {
            try {
                const response = await getForYouData()
                setForYouData(response.data)
            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchForYouData()
    }, [])

    const handleCompleteTask = async (issueId) => {
        try {
            await completeIssue(issueId)
            const res = await getForYouData()
            setForYouData(res.data)
        } catch (err) {
            console.error('Failed to complete task', err)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin shadow-lg"></div>
            </div>
        )
    }

    const activeTasks = forYouData.tasks.filter(t => {
        const lower = (t.status?.name || '').toLowerCase()
        return !lower.includes('done') && !lower.includes('complete')
    })

    return (
        <div className="max-w-[1600px] mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in duration-500">
            {/* Bento Header Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-2 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-8 rounded-[2rem] flex flex-col justify-between relative overflow-hidden group shadow-2xl">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-orange-500 rounded-full mix-blend-screen filter blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
                    <div className="relative z-10">
                        <span className="bg-orange-500/10 text-orange-400 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-orange-500/20">Alpha Access</span>
                        <h1 className="text-4xl font-black text-slate-100 mt-4 tracking-tight">
                            Welcome back, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">{user?.name || 'Hunter'}</span>
                        </h1>
                        <p className="text-slate-400 mt-4 max-w-sm font-medium">Your territories are secured. {activeTasks.length} active tangles require your attention today.</p>
                    </div>
                    <div className="mt-8 flex gap-3 relative z-10">
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-orange-500/20">Start Hunt</button>
                        <button className="bg-slate-700 hover:bg-slate-600 text-slate-100 px-6 py-2.5 rounded-xl font-bold text-sm transition-all border border-slate-600">Overview</button>
                    </div>
                </div>

                {/* Cat-istics Stats */}
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-[2rem] flex flex-col justify-between shadow-xl">
                    <div className="w-12 h-12 bg-pink-500/10 rounded-2xl flex items-center justify-center border border-pink-500/20">
                        <TrendingUp className="w-6 h-6 text-pink-400" />
                    </div>
                    <div>
                        <div className="text-3xl font-black text-slate-100">{forYouData.tasks.length}</div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Total Tangles</div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-700 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-pink-400">+12% from last cycle</span>
                        <ArrowUpRight className="w-4 h-4 text-pink-400" />
                    </div>
                </div>

                <div className="bg-slate-800 border border-slate-700 p-6 rounded-[2rem] flex flex-col justify-between shadow-xl">
                    <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center border border-orange-500/20">
                        <Target className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                        <div className="text-3xl font-black text-slate-100">{forYouData.spaces.length}</div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Active Territories</div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-700 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-orange-400">Security: Stable</span>
                        <Zap className="w-4 h-4 text-orange-400" />
                    </div>
                </div>
            </div>

            {/* Main Bento Layout Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                {/* Active Territories - Left Sidebar Style but Bento */}
                <div className="xl:col-span-3 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Territories</h2>
                        <button className="text-orange-400 text-[10px] font-black uppercase tracking-widest hover:text-orange-300">Expand</button>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {forYouData.spaces.slice(0, 3).map((space) => (
                            <div key={space.id} className="bg-slate-800 border border-slate-700 p-5 rounded-2xl hover:border-orange-500/50 transition-all group cursor-pointer shadow-md">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-700 group-hover:bg-orange-500/10 transition-colors">
                                        <Layout className="w-5 h-5 text-orange-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-bold text-slate-100 truncate">{space.name}</div>
                                        <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">Updated 2h ago</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-4 border-2 border-dashed border-slate-700 rounded-2xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:border-orange-500 hover:text-orange-400 transition-all">
                            New Territory
                        </button>
                    </div>
                </div>

                {/* Task Terminal - Main Content Bento */}
                <div className="xl:col-span-6 space-y-6">
                    <div className="bg-slate-800 border border-slate-700 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-8 bg-orange-500 rounded-full"></div>
                                <h2 className="text-2xl font-black text-slate-100 tracking-tight uppercase">Task Terminal</h2>
                            </div>
                            <div className="flex bg-slate-900/50 p-1 rounded-xl border border-slate-700">
                                <button
                                    onClick={() => setTaskFilter('active')}
                                    className={`px-5 py-2 text-[10px] font-black rounded-lg transition-all uppercase tracking-widest ${taskFilter === 'active' ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-200'}`}
                                >
                                    Hunting
                                </button>
                                <button
                                    onClick={() => setTaskFilter('completed')}
                                    className={`px-5 py-2 text-[10px] font-black rounded-lg transition-all uppercase tracking-widest ${taskFilter === 'completed' ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-200'}`}
                                >
                                    Caught
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {forYouData.tasks.length === 0 ? (
                                <div className="py-20 text-center text-slate-500 font-bold uppercase text-xs tracking-widest">No tangles detected.</div>
                            ) : (
                                forYouData.tasks.slice(0, 5).map((task) => (
                                    <div key={task.id} className="bg-slate-900/40 border border-slate-700/50 p-5 rounded-2xl hover:bg-slate-900/60 transition-all group border-l-4 border-l-transparent hover:border-l-orange-500">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4 flex-1 min-w-0">
                                                <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-black text-slate-500 border border-slate-700 group-hover:border-orange-500/30">
                                                    #{task.id.slice(0, 4)}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="text-sm font-bold text-slate-100 truncate group-hover:text-orange-400 transition-colors">{task.title}</div>
                                                    <div className="flex items-center gap-3 mt-1">
                                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{task.status?.name || 'Unknown'}</span>
                                                        <div className="w-1 h-1 bg-slate-700 rounded-full"></div>
                                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">High Prio</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button 
                                                onClick={() => handleCompleteTask(task.id)}
                                                className="w-10 h-10 bg-slate-800 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all group/btn border border-slate-700 hover:border-orange-400"
                                            >
                                                <Zap className="w-4 h-4 text-slate-500 group-hover/btn:text-white transition-colors" />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <button className="w-full mt-8 py-4 bg-slate-900/50 hover:bg-slate-700 border border-slate-700 rounded-2xl text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] transition-all">
                            Access Full Database
                        </button>
                    </div>
                </div>

                {/* Clowder Pulse - Right Sidebar Bento */}
                <div className="xl:col-span-3 space-y-6">
                    <div className="bg-slate-800 border border-slate-700 rounded-[2rem] p-6 shadow-xl relative overflow-hidden">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center">
                                <Clock className="w-4 h-4 text-purple-400" />
                            </div>
                            <h2 className="text-xs font-black text-slate-100 uppercase tracking-[0.2em]">Clowder Pulse</h2>
                        </div>
                        <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                            {forYouData.activity_stream.slice(0, 8).map((activity, i) => (
                                <div key={i} className="flex gap-4 group">
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 bg-slate-900 border border-slate-700 rounded-full flex items-center justify-center text-[10px] font-black text-orange-400 relative z-10 group-hover:scale-110 transition-transform">
                                            {activity.user_name?.charAt(0) || 'K'}
                                        </div>
                                        <div className="w-px h-full bg-slate-700 my-1 group-last:hidden"></div>
                                    </div>
                                    <div className="pb-6">
                                        <div className="text-[11px] font-bold text-slate-200">
                                            <span className="text-orange-400">{activity.user_name || 'Kitten'}</span> {activity.description}
                                        </div>
                                        <div className="text-[10px] font-bold text-slate-500 uppercase mt-1">2m ago</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Action Bento */}
                    <div className="bg-gradient-to-br from-orange-500 to-pink-600 rounded-[2rem] p-6 shadow-2xl text-white group cursor-pointer overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 filter blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <MessageSquare className="w-8 h-8 mb-4 relative z-10" />
                        <h3 className="text-xl font-black tracking-tight relative z-10">Broadcast Alert</h3>
                        <p className="text-white/70 text-xs mt-2 font-bold uppercase tracking-widest relative z-10">Notify all clowders</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard