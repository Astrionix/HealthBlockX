
import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Upload, MessageSquare, Activity } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const Layout = () => {
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', icon: Home, label: 'Dashboard' },
        { path: '/upload', icon: Upload, label: 'Upload Record' },
        { path: '/chat', icon: MessageSquare, label: 'AI Health Chat' },
    ];

    return (
        <div className="min-h-screen bg-[#0f172a] text-white flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-purple-400 mb-10">
                    HealthBlockX
                </h1>

                <nav className="flex-1 space-y-4">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive
                                        ? 'bg-sky-500/20 text-sky-400 shadow-lg shadow-sky-500/10'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                    }`}
                            >
                                <Icon size={20} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto pt-6 border-t border-slate-800">
                    {/* Replaced Static User Profile with Connect Button */}
                    <div className="scale-90 origin-left">
                        <ConnectButton showBalance={false} accountStatus="avatar" chainStatus="icon" />
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
                    <h2 className="text-lg font-semibold capitalize text-gray-200">
                        {location.pathname.replace('/', '')}
                    </h2>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2 text-xs font-mono bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20">
                            <Activity size={12} /> System Operational
                        </span>
                    </div>
                </header>
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
