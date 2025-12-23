
import React, { useEffect, useState } from 'react';
import { FileText, Calendar, Lock, Eye, Filter } from 'lucide-react';
import { API_BASE_URL } from '../config';
import HealthStream from '../components/HealthStream';
import BodyModel from '../components/BodyModel';

const Dashboard = () => {
    const [records, setRecords] = useState([]);
    const [filteredRecords, setFilteredRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBodyPart, setSelectedBodyPart] = useState(null);

    useEffect(() => {
        fetchRecords();
    }, []);

    // Filter logic
    useEffect(() => {
        if (!selectedBodyPart) {
            setFilteredRecords(records);
        } else {
            // Simple keyword matching for demo
            // e.g., "Chest" matches "Heart" or "Lung" or "Chest" in filename
            const lowerPart = selectedBodyPart.toLowerCase();
            const keywords = {
                'chest (heart/lungs)': ['heart', 'lung', 'chest', 'rib', 'cardio'],
                'brain / head': ['brain', 'head', 'skull', 'mri', 'ct'],
                'abdomen': ['stomach', 'liver', 'kidney', 'abdomen', 'gut'],
                'right arm': ['arm', 'hand', 'elbow', 'radius', 'ulna'],
                'left arm': ['arm', 'hand', 'elbow', 'radius', 'ulna'],
                'right leg': ['leg', 'knee', 'femur', 'ankle', 'foot'],
                'left leg': ['leg', 'knee', 'femur', 'ankle', 'foot']
            };

            const matchWords = keywords[lowerPart] || [lowerPart];

            const filtered = records.filter(rec =>
                matchWords.some(word => rec.file_name.toLowerCase().includes(word))
            );
            setFilteredRecords(filtered);
        }
    }, [selectedBodyPart, records]);

    const fetchRecords = async () => {
        try {
            const userId = localStorage.getItem('userId') || '123e4567-e89b-12d3-a456-426614174000';
            const res = await fetch(`${API_BASE_URL}/api/records?userId=${userId}`);
            const data = await res.json();

            if (Array.isArray(data)) {
                setRecords(data);
                setFilteredRecords(data);
            }
        } catch (e) {
            console.error("Failed to fetch", e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Top Section: Body Model + HealthStream */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <BodyModel onPartSelect={setSelectedBodyPart} selectedPart={selectedBodyPart} />
                    <div className="mt-4 flex justify-between items-center px-2">
                        <span className="text-gray-400 text-sm">Selected Zone: <span className="text-sky-400 font-bold">{selectedBodyPart || "None"}</span></span>
                        {selectedBodyPart && (
                            <button onClick={() => setSelectedBodyPart(null)} className="text-xs bg-slate-700 px-2 py-1 rounded text-white hover:bg-slate-600">Reset View</button>
                        )}
                    </div>
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <HealthStream />

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <h4 className="text-gray-400 text-xs uppercase mb-1">Total Files</h4>
                            <p className="text-2xl font-bold">{records.length}</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <h4 className="text-gray-400 text-xs uppercase mb-1">Encrypted Volume</h4>
                            <p className="text-2xl font-bold text-sky-400">420 MB</p>
                        </div>
                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <h4 className="text-gray-400 text-xs uppercase mb-1">Chain Status</h4>
                            <p className="text-2xl font-bold text-emerald-400">Synced</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Records List */}
            <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden min-h-[300px]">
                <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                    <h3 className="text-xl font-semibold flex items-center gap-2">
                        Medical Records
                        {selectedBodyPart && <span className="text-sm font-normal text-gray-400">({selectedBodyPart})</span>}
                    </h3>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white px-3 py-1 rounded-lg hover:bg-white/5 transition">
                            <Filter size={14} /> Filter
                        </button>
                        <button onClick={fetchRecords} className="text-sm text-sky-400 hover:underline">Refresh</button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/50 text-gray-400 text-sm uppercase tracking-wider">
                            <tr>
                                <th className="p-6 font-medium">Record Name</th>
                                <th className="p-6 font-medium">Type</th>
                                <th className="p-6 font-medium">Date</th>
                                <th className="p-6 font-medium">Verification</th>
                                <th className="p-6 font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700 text-sm">
                            {loading ? (
                                <tr><td colSpan="5" className="p-6 text-center text-gray-400">Loading records...</td></tr>
                            ) : filteredRecords.length === 0 ? (
                                <tr><td colSpan="5" className="p-6 text-center text-gray-400">
                                    {selectedBodyPart ? `No records found for ${selectedBodyPart}.` : "No records found. Upload one to get started."}
                                </td></tr>
                            ) : (
                                filteredRecords.map((rec) => (
                                    <tr key={rec.id} className="hover:bg-white/5 transition group">
                                        <td className="p-6 flex items-center gap-3 font-medium">
                                            <div className="p-2 bg-sky-500/10 text-sky-400 rounded-lg group-hover:bg-sky-500 group-hover:text-white transition"><FileText size={18} /></div>
                                            {rec.file_name}
                                        </td>
                                        <td className="p-6 text-gray-400">{rec.file_type}</td>
                                        <td className="p-6 text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} />
                                                {new Date(rec.created_at).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                                                <span className="text-xs text-gray-300 font-mono">
                                                    {rec.ipfs_cid ? rec.ipfs_cid.substring(0, 6) + "..." : "Pending"}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <button className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition">
                                                <Eye size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
