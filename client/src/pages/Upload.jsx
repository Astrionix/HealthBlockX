
import React, { useState } from 'react';
import { Upload as UploadIcon, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { API_BASE_URL } from '../config';

const UploadPage = () => {
    const [file, setFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setResult(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        // Hardcoded user ID for demo
        formData.append('userId', localStorage.getItem('userId') || '123e4567-e89b-12d3-a456-426614174000');

        try {
            const response = await fetch(`${API_BASE_URL}/api/upload`, {
                method: 'POST',
                body: formData,
            });
            const data = await response.json();
            if (data.success) {
                setResult(data);
            } else {
                alert("Upload failed: " + (data.error || "Unknown"));
            }
        } catch (error) {
            console.error(error);
            alert("Upload error");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-slate-800 rounded-2xl border border-slate-700 p-8 text-center">
                <div className="w-20 h-20 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <UploadIcon size={32} className="text-sky-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Upload Medical Record</h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                    Securely upload X-rays, MRI scans, or PDF reports. Files are encrypted and stored on IPFS.
                </p>

                <label className="block w-full max-w-lg mx-auto cursor-pointer group">
                    <input type="file" className="hidden" onChange={handleFileChange} />
                    <div className={`border-2 border-dashed border-slate-600 rounded-xl p-8 transition ${file ? 'bg-sky-500/5 border-sky-500/50' : 'hover:bg-slate-700/50 group-hover:border-slate-500'}`}>
                        {file ? (
                            <div className="flex items-center justify-center gap-3 text-sky-400 font-medium">
                                <FileText />
                                {file.name}
                            </div>
                        ) : (
                            <span className="text-gray-400 group-hover:text-gray-200">Click to select file</span>
                        )}
                    </div>
                </label>

                <button
                    onClick={handleUpload}
                    disabled={!file || isUploading}
                    className="mt-8 px-8 py-3 bg-gradient-to-r from-sky-500 to-purple-500 rounded-lg font-bold shadow-lg shadow-sky-500/20 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 mx-auto w-full max-w-sm"
                >
                    {isUploading ? <><Loader2 className="animate-spin" /> Processing AI Analysis...</> : "Secure Upload & Analyze"}
                </button>
            </div>

            {result && (
                <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-8 animate-in fade-in slide-in-from-bottom-4">
                    <div className="flex items-start gap-4">
                        <div className="bg-emerald-500/10 p-3 rounded-full text-emerald-400">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-emerald-400 mb-2">Upload Successful</h3>
                            <p className="text-gray-300 text-sm mb-4">
                                Your file has been encrypted and pinned to IPFS.
                                <br />
                                <span className="font-mono bg-black/20 px-2 py-1 rounded text-emerald-200/70 mt-1 inline-block">CID: {result.record.ipfs_cid}</span>
                            </p>

                            {result.analysis && (
                                <div className="bg-slate-900/50 rounded-xl p-6 border border-white/10 mt-4">
                                    <h4 className="text-sky-400 font-bold mb-3 flex items-center gap-2">Gemini Vision Analysis</h4>
                                    <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{result.analysis}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UploadPage;
