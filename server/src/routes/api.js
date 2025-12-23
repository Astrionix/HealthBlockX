
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadRecord, getRecords, chat } = require('../controllers/recordController');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', upload.single('file'), uploadRecord);
router.get('/records', getRecords);
router.post('/chat', chat);

module.exports = router;
