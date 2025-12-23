
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Landing() {
    const [role, setRole] = useState(null);
    const navigate = useNavigate();

    const handleEnterDashboard = () => {
        // Basic role routing simulation
        localStorage.setItem('userRole', role);
        localStorage.setItem('userId', '123e4567-e89b-12d3-a456-426614174000'); // Mock ID

        if (role === 'doctor') {
            navigate('/doctor-dashboard');
        } else {
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
            <header className="absolute top-0 w-full p-6 flex justify-between items-center backdrop-blur-sm border-b border-white/10 z-10">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-purple-400">
                    MedChainAI
                </h1>
                <div className="flex gap-4">
                    <button
                        onClick={() => navigate('/emergency')}
                        className="px-4 py-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/50 hover:bg-red-500 hover:text-white transition font-bold text-sm tracking-wide animate-pulse"
                    >
                        EMERGENCY ACCESS
                    </button>
                    <button className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition backdrop-blur-md border border-white/10">
                        Connect Wallet
                    </button>
                </div>
            </header>

            <main className="flex flex-col items-center text-center p-8 max-w-4xl z-10">
                <h2 className="text-6xl font-extrabold mb-6 tracking-tight">
                    Decentralized Health <br />
                    <span className="text-sky-400">Powered by AI</span>
                </h2>
                <p className="text-xl text-gray-300 mb-10 max-w-2xl">
                    Secure, patient-owned medical records on IPFS & Blockchain.
                    Enhanced with Gemini Vision & Groq LLM for instant insights.
                </p>

                {!role ? (
                    <div className="flex gap-6">
                        <button
                            onClick={() => setRole('patient')}
                            className="px-8 py-4 bg-sky-500 hover:bg-sky-600 rounded-xl font-bold text-lg shadow-lg shadow-sky-500/20 transition transform hover:scale-105"
                        >
                            I'm a Patient
                        </button>
                        <button
                            onClick={() => setRole('doctor')}
                            className="px-8 py-4 bg-purple-500 hover:bg-purple-600 rounded-xl font-bold text-lg shadow-lg shadow-purple-500/20 transition transform hover:scale-105"
                        >
                            I'm a Doctor
                        </button>
                    </div>
                ) : (
                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10 w-full max-w-md animate-fade-in backdrop-blur-md">
                        <h3 className="text-2xl font-bold mb-4 capitalize">Welcome, {role}</h3>
                        <p className="text-gray-400 mb-6">Connect your wallet to access your dashboard.</p>
                        <button
                            className="w-full py-3 bg-gradient-to-r from-sky-500 to-purple-500 rounded-lg font-semibold hover:opacity-90 transition shadow-lg"
                            onClick={handleEnterDashboard}
                        >
                            Enter Dashboard
                        </button>
                        <button
                            className="mt-4 text-sm text-gray-400 hover:text-white"
                            onClick={() => setRole(null)}
                        >
                            Back
                        </button>
                    </div>
                )}
            </main>

            <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>

            {/* Decorative Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl -z-0 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-600/20 rounded-full blur-3xl -z-0 animate-pulse delay-1000"></div>
        </div>
    );
}

export default Landing;
