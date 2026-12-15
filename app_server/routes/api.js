const express = require('express');
const router = express.Router();
const { expressjwt } = require('express-jwt');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Verify authentication tokens.
const auth = expressjwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256'],
    requestProperty: 'auth'
});

// Login endpoint.
router.post('/login', authController.login);

// Restricted registration endpoint.
router.post('/register', auth, authController.register);

// Get all trips - public access.
router.get('/trips', tripsController.tripsList);

// Get a single trip - public access.
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// Add a trip - authentication required.
router.post('/trips', auth, tripsController.tripsAddTrip);

// Update a trip - authentication required.
router.put('/trips/:tripCode', auth, tripsController.tripsUpdateTrip);

// Delete a trip - authentication required.
router.delete('/trips/:tripCode', auth, tripsController.tripsDeleteTrip);

module.exports = router;