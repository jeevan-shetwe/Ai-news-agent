const express = require('express');
const router = express.Router();
const { fetchNews } = require('../controllers/externalNewsController');

// Example: GET /api/external-news?category=technology
router.get('/', fetchNews);

module.exports = router;
