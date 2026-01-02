const express = require('express');
const router = express.Router();

// Import route modules
const homeRoutes = require('./home.routes');

// Mount routes
router.use('/home', homeRoutes);

module.exports = router;

