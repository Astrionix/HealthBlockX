
import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User as UserIcon, Mic, MicOff, Volume2 } from 'lucide-react';
import { API_BASE_URL } from '../config';

const ChatPage = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! I am Jarvis, your AI Health Assistant. I have analyzed your recent uploads. How can I help you?' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Speech Recognition Setup
    const startListening = () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert("Speech recognition not supported in this browser. Try Chrome.");
            return;
        }
        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
            // Optionally auto-send: handleSend(transcript);
        };
        recognition.start();
    };

    const speakText = (text) => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
    };

    const handleSend = async (manualInput = null) => {
        const textToSend = manualInput || input;
        if (!textToSend.trim()) return;

        const userMsg = { role: 'user', content: textToSend };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const userId = localStorage.getItem('userId') || '123e4567-e89b-12d3-a456-426614174000';
            const res = await fetch(`${API_BASE_URL}/api/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: userMsg.content, userId })
            });
            const data = await res.json();

            const aiResponse = data.response;
            setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
            speakText(aiResponse); // Auto-speak response

        } catch (e) {
            setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error connecting to the neural net." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto h-[700px] flex flex-col bg-slate-900 rounded-3xl border border-slate-700 overflow-hidden shadow-2xl shadow-sky-900/20 relative">

            {/* Header / Status */}
            <div className="absolute top-0 w-full bg-slate-900/90 backdrop-blur border-b border-slate-800 p-4 z-10 flex justify-between items-center px-6">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Online // Jarvis Active</span>
                </div>
                <button onClick={() => window.speechSynthesis.cancel()} className="text-slate-500 hover:text-white transition">
                    <Volume2 size={16} />
                </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 pt-20">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-in slide-in-from-bottom-2 fade-in duration-300`}>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-lg ${msg.role === 'assistant' ? 'bg-gradient-to-br from-sky-500 to-indigo-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                            {msg.role === 'assistant' ? <Bot size={24} /> : <UserIcon size={24} />}
                        </div>
                        <div className={`p-6 rounded-3xl max-w-[75%] shadow-sm ${msg.role === 'assistant'
                                ? 'bg-slate-800/80 border border-slate-700 text-gray-100 rounded-tl-none'
                                : 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-tr-none'
                            }`}>
                            <p className="leading-relaxed text-lg">{msg.content}</p>
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex gap-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center shrink-0">
                            <Bot size={24} />
                        </div>
                        <div className="bg-slate-800/80 border border-slate-700 p-6 rounded-3xl rounded-tl-none">
                            <div className="flex gap-2">
                                <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce delay-100"></div>
                                <div className="w-2 h-2 bg-sky-400 rounded-full animate-bounce delay-200"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-slate-900 border-t border-slate-800">
                <div className="flex gap-4 items-end">
                    <div className="relative flex-1">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            placeholder="Type or speak..."
                            className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-sky-500 outline-none resize-none h-[60px] pr-12 scrollbar-hide"
                        />
                        <button
                            onClick={startListening}
                            className={`absolute right-3 top-3 p-2 rounded-full transition-all ${isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'hover:bg-slate-700 text-slate-400'
                                }`}
                        >
                            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                        </button>
                    </div>

                    <button
                        onClick={() => handleSend()}
                        disabled={loading || !input.trim()}
                        className="bg-sky-500 hover:bg-sky-600 text-white p-4 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-sky-500/20 h-[60px] w-[60px] flex items-center justify-center"
                    >
                        <Send size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
