const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    voiceFile: {
      filename: { type: String, required: true },
      originalName: { type: String, required: true },
      mimetype: { type: String },
      size: { type: Number },
      path: { type: String, required: true },
    },
    analysis: {
      status: {
        type: String,
        enum: ['pending', 'processing', 'completed', 'failed'],
        default: 'pending',
      },
      result: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
      },
      completedAt: { type: Date },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Session', sessionSchema);
