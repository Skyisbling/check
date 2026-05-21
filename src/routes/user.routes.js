const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const { getMe, getHistory, getRecords } = require('../controllers/userController');

// All user routes require authentication
router.use(protect);

// GET /api/user/me
router.get('/me', getMe);

// GET /api/user/history
router.get('/history', getHistory);

// GET /api/user/records
router.get('/records', getRecords);

module.exports = router;
