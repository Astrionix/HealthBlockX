
import React, { useState } from 'react';
import { Search, User, FileText, ShieldCheck, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DoctorDashboard = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [accessStatus, setAccessStatus] = useState(null);

    const handleSearch = (e) => {
        e.preventDefault();
        // Mock search simulation
        setAccessStatus('verifying');
        setTimeout(() => {
            setAccessStatus('found');
        }, 1500);
    };

    return (
        <div className="space-y-8 p-4">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Doctor Portal</h1>
                    <p className="text-purple-400">Dr. Sarah Strange (Neurosurgeon)</p>
                </div>
                <div className="bg-purple-500/10 px-4 py-2 rounded-full border border-purple-500/20 text-purple-300 text-sm flex items-center gap-2">
                    <ShieldCheck size={16} /> Credential Verified (0x89...22)
                </div>
            </header>

            {/* Patient Search */}
            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl max-w-2xl mx-auto">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <Search className="text-purple-400" /> Find Patient Record
                </h2>
                <form onSubmit={handleSearch} className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Enter Patient Wallet Address or Digital ID (ENS)"
                        className="flex-1 bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl font-bold transition">
                        Search Chain
                    </button>
                </form>

                {accessStatus === 'verifying' && (
                    <div className="mt-8 text-center text-gray-400 animate-pulse">
                        Querying Smart Contract Registry...
                    </div>
                )}

                {accessStatus === 'found' && (
                    <div className="mt-8 bg-slate-900/50 p-6 rounded-xl border border-purple-500/30 animate-in fade-in slide-in-from-bottom-2">
                        <div className="flex items-start justify-between">
                            <div className="flex gap-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                                    P
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Patient: 0x12...34AF</h3>
                                    <p className="text-gray-400 text-sm">Status: <span className="text-emerald-400">Active</span></p>
                                    <div className="flex gap-2 mt-2">
                                        <span className="px-2 py-1 bg-slate-800 rounded text-xs text-gray-300">Bio-Twin Available</span>
                                        <span className="px-2 py-1 bg-slate-800 rounded text-xs text-gray-300">12 Records</span>
                                    </div>
                                </div>
                            </div>
                            <button className="bg-purple-500/20 text-purple-300 border border-purple-500/50 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-500 hover:text-white transition">
                                Request Access Token
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Recent Requests */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-lg font-bold mb-4 text-gray-200">Pending Access Requests</h3>
                    <div className="space-y-4">
                        {[1, 2].map(i => (
                            <div key={i} className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                                <div className="flex items-center gap-3">
                                    <User size={20} className="text-gray-500" />
                                    <div>
                                        <p className="font-mono text-sm text-gray-300">0x77...88B{i}</p>
                                        <p className="text-xs text-gray-500">Requested 2h ago</p>
                                    </div>
                                </div>
                                <span className="text-yellow-500 text-xs bg-yellow-500/10 px-2 py-1 rounded border border-yellow-500/20">Awaiting Signature</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-lg font-bold mb-4 text-gray-200">Recent Consultations</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                            <div className="flex items-center gap-3">
                                <FileText size={20} className="text-emerald-500" />
                                <div>
                                    <p className="font-semibold text-gray-200">MRI Analysis - Patient 0x99</p>
                                    <p className="text-xs text-gray-500">AI Summary Reviewed</p>
                                </div>
                            </div>
                            <button className="text-sky-400 text-sm hover:underline">View</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
