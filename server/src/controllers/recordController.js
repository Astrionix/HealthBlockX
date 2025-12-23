
const supabase = require('../config/supabase');
const { analyzeImage, analyzeText, chatWithAssistant } = require('../services/aiService');
const crypto = require('crypto');
const pdfParse = require('pdf-parse');

// Mock IPFS Upload
const uploadToIPFS = async (fileBuffer) => {
    return "Qm" + crypto.randomBytes(23).toString('hex');
};

exports.uploadRecord = async (req, res) => {
    try {
        const { userId } = req.body;
        const file = req.file;

        if (!file || !userId) return res.status(400).json({ error: "Missing file or user" });

        console.log(`Processing upload: ${file.originalname} (${file.mimetype})`);

        // 1. Upload to IPFS (Mock)
        const ipfsCid = await uploadToIPFS(file.buffer);
        const fileHash = crypto.createHash('sha256').update(file.buffer).digest('hex');

        // 2. AI Analysis
        let aiSummary = null;
        try {
            if (file.mimetype.startsWith('image/')) {
                const base64Info = file.buffer.toString('base64');
                aiSummary = await analyzeImage(base64Info, file.mimetype);
            } else if (file.mimetype === 'application/pdf') {
                const pdfData = await pdfParse(file.buffer);
                // console.log("PDF Text Extracted:", pdfData.text.substring(0, 100) + "...");
                aiSummary = await analyzeText(pdfData.text);
            }
        } catch (err) {
            console.error("AI Analysis failed:", err);
            aiSummary = "Analysis could not be completed.";
        }

        // 3. Store in Supabase
        const { data, error } = await supabase.from('records').insert({
            user_id: userId,
            file_name: file.originalname,
            file_type: file.mimetype,
            ipfs_cid: ipfsCid,
            file_hash: fileHash,
        }).select().single();

        if (error) throw error;

        // Save interaction/summary
        if (aiSummary) {
            await supabase.from('interactions').insert({
                user_id: userId,
                record_id: data.id,
                interaction_type: 'analysis',
                ai_response_summary: aiSummary
            });
        }

        res.json({
            success: true,
            record: data,
            analysis: aiSummary
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Upload failed: " + err.message });
    }
};

exports.getRecords = async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId) return res.status(400).json({ error: "User ID required" });

        const { data, error } = await supabase
            .from('records')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.chat = async (req, res) => {
    try {
        const { query, userId } = req.body;

        // Fetch recent analysis context from interactions table
        const { data: interactions } = await supabase
            .from('interactions')
            .select('ai_response_summary')
            .eq('user_id', userId)
            .eq('interaction_type', 'analysis')
            .order('timestamp', { ascending: false })
            .limit(3);

        const context = interactions ? interactions.map(i => i.ai_response_summary).join("\n---\n") : "";

        const response = await chatWithAssistant(query, context || "No medical records found.");

        res.json({ response });
    } catch (err) {
        console.error("Chat Error:", err);
        res.status(500).json({ error: err.message });
    }
};
