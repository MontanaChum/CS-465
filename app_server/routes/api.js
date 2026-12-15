const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// Get all trips.
router.get('/trips', tripsController.tripsList);

// Get a single trip by its code.
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// Add a new trip.
router.post('/trips', tripsController.tripsAddTrip);

// Update an existing trip.
router.put('/trips/:tripCode', tripsController.tripsUpdateTrip);

// Delete an existing trip.
router.delete('/trips/:tripCode', tripsController.tripsDeleteTrip);

module.exports = router;