const User = require('../models/User');
const Session = require('../models/Session');

// GET /api/user/me
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/user/history
exports.getHistory = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [sessions, total] = await Promise.all([
      Session.find({ user: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('-voiceFile.path'),
      Session.countDocuments({ user: req.user._id }),
    ]);

    res.json({
      success: true,
      sessions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/user/records
exports.getRecords = async (req, res, next) => {
  try {
    const sessions = await Session.find({
      user: req.user._id,
      'analysis.status': 'completed',
    })
      .sort({ createdAt: -1 })
      .select('voiceFile.originalName analysis.result analysis.completedAt createdAt');

    res.json({
      success: true,
      records: sessions,
      count: sessions.length,
    });
  } catch (error) {
    next(error);
  }
};
