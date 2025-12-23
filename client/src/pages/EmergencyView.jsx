
import React from 'react';
import { Siren, Activity, Phone, ShieldAlert, HeartPulse, Droplet } from 'lucide-react';

const EmergencyView = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-white p-6 relative overflow-hidden">
            {/* Background Animation */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-slate-950 to-slate-950 animate-pulse"></div>

            <header className="relative z-10 flex justify-between items-center border-b border-red-900/50 pb-6 mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-red-600 rounded-lg animate-pulse shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                        <Siren size={32} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black uppercase tracking-wider text-red-500">Emergency Access Protocol</h1>
                        <p className="text-red-400 font-mono text-sm">LEVEL 1 TRIAGE - AUTHORIZED PERSONNEL ONLY</p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-4xl font-mono font-bold text-white">00:00:00</div>
                    <div className="text-red-500 text-xs uppercase tracking-widest">Incident Timer</div>
                </div>
            </header>

            <main className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-6">

                {/* Critical Vitals - Left Column */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-slate-900/80 border-l-4 border-red-500 p-6 rounded-r-xl">
                        <h3 className="text-gray-400 text-xs uppercase mb-2 flex items-center gap-2"><HeartPulse size={14} /> Blood Type</h3>
                        <p className="text-4xl font-black text-white">O<span className="text-red-500">+</span></p>
                        <p className="text-xs text-green-400 mt-1">Universal Donor</p>
                    </div>

                    <div className="bg-slate-900/80 border-l-4 border-orange-500 p-6 rounded-r-xl">
                        <h3 className="text-gray-400 text-xs uppercase mb-2 flex items-center gap-2"><ShieldAlert size={14} /> Allergies</h3>
                        <ul className="text-xl font-bold text-white space-y-1">
                            <li className="text-orange-400">PENICILLIN</li>
                            <li>PEANUTS</li>
                        </ul>
                    </div>

                    <div className="bg-slate-900/80 border-l-4 border-sky-500 p-6 rounded-r-xl">
                        <h3 className="text-gray-400 text-xs uppercase mb-2 flex items-center gap-2"><Droplet size={14} /> Condition</h3>
                        <p className="text-xl font-bold text-white">Type 1 Diabetes</p>
                        <p className="text-sm text-gray-400 mt-1">Insulin Dependent</p>
                    </div>
                </div>

                {/* Main Body visual - Center Column */}
                <div className="md:col-span-2 bg-slate-900/50 rounded-2xl border border-red-900/30 flex flex-col items-center justify-center p-10 relative">
                    <div className="absolute inset-0 bg-grid-white/[0.02]"></div>
                    {/* Simplified visual for emergency */}
                    <div className="w-64 h-96 border-2 border-red-500/20 rounded-3xl relative flex items-center justify-center">
                        <div className="absolute top-10 w-40 h-40 bg-red-500/10 rounded-full blur-2xl animate-pulse"></div>
                        <Activity size={64} className="text-red-500 animate-bounce" />
                        <p className="absolute bottom-10 text-red-400 font-mono text-center">SCANNING BIOMETRICS...<br />CRITICAL</p>
                    </div>
                </div>

                {/* Actions - Right Column */}
                <div className="md:col-span-1 space-y-4">
                    <button className="w-full p-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-[0_0_15px_rgba(220,38,38,0.3)] transition transform hover:scale-105 flex items-center justify-center gap-2">
                        <Phone size={20} />
                        CONTACT KIN
                    </button>
                    <button className="w-full p-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-600 transition">
                        VIEW MEDICATIONS
                    </button>
                    <button className="w-full p-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-600 transition">
                        SURGICAL HISTORY
                    </button>

                    <div className="mt-8 p-4 bg-yellow-900/20 border border-yellow-700/50 rounded-xl">
                        <h4 className="text-yellow-500 font-bold text-sm mb-2 flex items-center gap-2">
                            <ShieldAlert size={16} /> AUDIT LOGGING ACTIVE
                        </h4>
                        <p className="text-xs text-yellow-200/70">
                            Accessing this record triggers an immutable blockchain event. Unauthorized access is a federal offense.
                        </p>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default EmergencyView;
