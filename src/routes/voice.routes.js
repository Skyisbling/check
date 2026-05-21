const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  uploadVoice,
  analyzeVoice,
  getSession,
} = require('../controllers/voiceController');

// All voice routes require authentication
router.use(protect);

// POST /api/voice/upload
router.post('/upload', upload.single('voice'), uploadVoice);

// POST /api/voice/analyze/:sessionId
router.post('/analyze/:sessionId', analyzeVoice);

// GET /api/voice/session/:sessionId
router.get('/session/:sessionId', getSession);

module.exports = router;
