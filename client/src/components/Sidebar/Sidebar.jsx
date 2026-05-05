import React, { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Home, Star, Map, PawPrint, ChevronDown, ChevronRight, Shield, Target, Menu, ChevronLeft, Layout, Zap, Compass, Crosshair } from 'lucide-react'
import { getMySpaces } from '../../api'
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
    const { isAdmin } = useAuth()
    const [spaces, setSpaces] = useState([])
    const [loading, setLoading] = useState(true)
    const [isSpacesOpen, setIsSpacesOpen] = useState(false)
    const [isCollapsed, setIsCollapsed] = useState(false)
    const location = useLocation()

    const navItems = [
        { icon: Compass, label: 'Sector Overview', path: '/dashboard' },
        { icon: Star, label: 'Marked Hunts', path: '/starred' },
    ]

    const otherNavItems = [
        { icon: PawPrint, label: 'Clowder Squads', path: '/teams' },
    ]

    const colors = [
        'bg-orange-500',
        'bg-pink-500',
        'bg-purple-500',
        'bg-blue-500',
        'bg-teal-500',
    ]

    useEffect(() => {
        const fetchSpaces = async () => {
            try {
                const response = await getMySpaces()
                const spacesData = response.data.map((space, index) => ({
                    id: space.id,
                    label: space.name,
                    color: colors[index % colors.length],
                    path: `/spaces/${space.id}`
                }))
                setSpaces(spacesData)
                if (location.pathname.startsWith('/spaces/')) {
                    setIsSpacesOpen(true)
                }
            } catch (error) {
                console.error('Error fetching spaces:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchSpaces()
    }, [])

    const toggleSpaces = () => setIsSpacesOpen(!isSpacesOpen)
    const toggleSidebar = () => setIsCollapsed(!isCollapsed)

    return (
        <aside className={`${isCollapsed ? 'w-20' : 'w-72'} h-[calc(100vh-20px)] mt-5 bg-slate-900 border-r border-slate-800/50 flex flex-col p-6 sticky top-0 overflow-y-auto transition-all duration-500 ease-in-out shadow-2xl z-40`}>
            {/* Collapse Toggle */}
            <div className="flex justify-end mb-8">
                <button 
                    onClick={toggleSidebar} 
                    className="p-2 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-orange-500/50 text-slate-500 hover:text-orange-400 transition-all group"
                >
                    {isCollapsed ? <Menu className="h-5 w-5 group-hover:rotate-90 transition-transform" /> : <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />}
                </button>
            </div>

            {/* Main Navigation */}
            <div className="space-y-2 flex-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        className={({ isActive }) =>
                            `w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all group ${isActive
                                ? 'bg-gradient-to-r from-orange-500/10 to-pink-600/10 text-orange-400 border border-orange-500/20 shadow-lg shadow-orange-500/5'
                                : 'text-slate-500 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon className={`h-5 w-5 ${isActive ? 'text-orange-500' : 'text-slate-600 group-hover:text-slate-400'} transition-colors`} />
                                {!isCollapsed && <span className="truncate">{item.label}</span>}
                            </>
                        )}
                    </NavLink>
                ))}

                {/* Territories Dropdown */}
                <div className="pt-4">
                    <button
                        onClick={toggleSpaces}
                        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all group ${isSpacesOpen || location.pathname.startsWith('/spaces/')
                            ? 'text-slate-200'
                            : 'text-slate-500 hover:text-slate-200'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <Map className={`h-5 w-5 ${isSpacesOpen || location.pathname.startsWith('/spaces/') ? 'text-orange-500' : 'text-slate-600 group-hover:text-slate-400'}`} />
                            {!isCollapsed && <span>Territories</span>}
                        </div>
                        {!isCollapsed && (
                            <ChevronDown className={`h-4 w-4 text-slate-600 transition-transform duration-300 ${isSpacesOpen ? 'rotate-180' : ''}`} />
                        )}
                    </button>

                    {!isCollapsed && isSpacesOpen && (
                        <div className="mt-2 ml-6 space-y-1.5 border-l-2 border-slate-800 pl-4 animate-in slide-in-from-left duration-300">
                            {loading ? (
                                <div className="px-3 py-2 text-[8px] font-black text-slate-600 uppercase tracking-widest">Scanning...</div>
                            ) : spaces.length === 0 ? (
                                <div className="px-3 py-2 text-[8px] font-black text-slate-600 uppercase tracking-widest">No Sectors</div>
                            ) : (
                                spaces.map((space) => (
                                    <NavLink
                                        key={space.id}
                                        to={space.path}
                                        className={({ isActive }) =>
                                            `w-full flex items-center gap-3 px-3 py-2.5 text-[9px] font-black uppercase tracking-widest transition-all group rounded-xl ${isActive 
                                                ? 'bg-slate-800 text-orange-400 border border-slate-700' 
                                                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/30'
                                            }`
                                        }
                                    >
                                        <div className={`h-2 w-2 rounded-full ${space.color} shadow-[0_0_8px_rgba(0,0,0,0.5)] group-hover:scale-150 transition-transform`} />
                                        <span className="truncate">{space.label}</span>
                                    </NavLink>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {otherNavItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        className={({ isActive }) =>
                            `w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all group ${isActive
                                ? 'bg-gradient-to-r from-orange-500/10 to-pink-600/10 text-orange-400 border border-orange-500/20 shadow-lg shadow-orange-500/5'
                                : 'text-slate-500 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon className={`h-5 w-5 ${isActive ? 'text-orange-500' : 'text-slate-600 group-hover:text-slate-400'}`} />
                                {!isCollapsed && <span className="truncate">{item.label}</span>}
                            </>
                        )}
                    </NavLink>
                ))}

                {isAdmin && (
                    <div className="pt-8 mt-8 border-t border-slate-800/50">
                        {!isCollapsed && <p className="px-4 mb-4 text-[8px] font-black text-slate-600 uppercase tracking-[0.3em]">Command Center</p>}
                        <div className="space-y-2">
                            <NavLink
                                to="/admin"
                                className={({ isActive }) =>
                                    `w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all group ${isActive
                                        ? 'bg-slate-800 text-orange-400 border border-slate-700'
                                        : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/30'
                                    }`
                                }
                            >
                                <Shield className="h-5 w-5 text-slate-600 group-hover:text-slate-400" />
                                {!isCollapsed && 'HQ Intel'}
                            </NavLink>
                            <NavLink
                                to="/admin/projects"
                                className={({ isActive }) =>
                                    `w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all group ${isActive
                                        ? 'bg-slate-800 text-orange-400 border border-slate-700'
                                        : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/30'
                                    }`
                                }
                            >
                                <Crosshair className="h-5 w-5 text-slate-600 group-hover:text-slate-400" />
                                {!isCollapsed && 'Kill Targets'}
                            </NavLink>
                        </div>
                    </div>
                )}
            </div>

            {/* Tactical Footer */}
            <div className="mt-auto pt-8">
                {!isCollapsed && (
                    <div className="bg-slate-800/40 border border-slate-800 p-4 rounded-2xl">
                        <div className="flex items-center gap-2 mb-2">
                            <Zap className="w-3 h-3 text-orange-500" />
                            <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Power Level: Stable</span>
                        </div>
                        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                            <div className="w-[85%] h-full bg-gradient-to-r from-orange-500 to-pink-600"></div>
                        </div>
                    </div>
                )}
            </div>
        </aside>
    )
}

export default Sidebar
