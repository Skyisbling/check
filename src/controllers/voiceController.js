const Session = require('../models/Session');
const { analyzeVoice } = require('../services/aiAnalysis');

// POST /api/voice/upload
exports.uploadVoice = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No audio file uploaded',
      });
    }

    const session = await Session.create({
      user: req.user._id,
      voiceFile: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size,
        path: req.file.path,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Voice file uploaded successfully',
      session: {
        id: session._id,
        voiceFile: session.voiceFile,
        analysis: session.analysis,
        createdAt: session.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/voice/analyze/:sessionId
exports.analyzeVoice = async (req, res, next) => {
  try {
    const session = await Session.findOne({
      _id: req.params.sessionId,
      user: req.user._id,
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found',
      });
    }

    if (session.analysis.status === 'completed') {
      return res.json({
        success: true,
        message: 'Analysis already completed',
        result: session.analysis.result,
      });
    }

    // Update status to processing
    session.analysis.status = 'processing';
    await session.save();

    // Run AI analysis
    const result = await analyzeVoice(session.voiceFile.path);

    // Save result
    session.analysis.status = 'completed';
    session.analysis.result = result;
    session.analysis.completedAt = new Date();
    await session.save();

    res.json({
      success: true,
      message: 'Analysis complete',
      result,
    });
  } catch (error) {
    // Mark as failed if analysis errors out
    if (req.params.sessionId) {
      await Session.findByIdAndUpdate(req.params.sessionId, {
        'analysis.status': 'failed',
      });
    }
    next(error);
  }
};

// GET /api/voice/session/:sessionId
exports.getSession = async (req, res, next) => {
  try {
    const session = await Session.findOne({
      _id: req.params.sessionId,
      user: req.user._id,
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found',
      });
    }

    res.json({ success: true, session });
  } catch (error) {
    next(error);
  }
};
