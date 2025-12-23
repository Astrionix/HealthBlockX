
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Heart, Zap } from 'lucide-react';

const HealthStream = () => {
    const [data, setData] = useState([]);

    // Generate real-time mock data
    useEffect(() => {
        const interval = setInterval(() => {
            setData(currentData => {
                const now = new Date();
                const timeStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

                // Simulate Heart Rate (60-100 bpm + noise)
                const bpm = Math.floor(60 + Math.random() * 40);
                // Simulate O2 (95-100%)
                const o2 = 95 + Math.random() * 5;

                const newPoint = { time: timeStr, bpm, o2 };
                const newData = [...currentData, newPoint];
                if (newData.length > 20) newData.shift(); // Keep last 20 points
                return newData;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    if (data.length === 0) return <div className="text-gray-500 animate-pulse">Initializing Biosensors...</div>;

    const currentHeartRate = data[data.length - 1].bpm;

    return (
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-sky-400 font-bold flex items-center gap-2">
                    <Activity className="animate-pulse" size={18} />
                    LIVE BIOMETRICS
                </h3>
                <div className="flex gap-4">
                    <div className="text-right">
                        <span className="text-xs text-gray-400 block">HEART RATE</span>
                        <span className="text-2xl font-mono font-bold text-white">{currentHeartRate} <span className="text-sm text-gray-500">BPM</span></span>
                    </div>
                </div>
            </div>

            <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorBpm" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
                            itemStyle={{ color: '#0ea5e9' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="bpm"
                            stroke="#0ea5e9"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorBpm)"
                            isAnimationActive={false} // Disable animation for smoother realtime updates
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default HealthStream;
