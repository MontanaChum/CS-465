
const mongoose = require('./db');
const Trip = require('./travlr');
const fs = require('fs');
const path = require('path');

// Read trip data from the JSON file
const trips = JSON.parse(
    fs.readFileSync(
        path.join(__dirname, '../../data/trips.json'),
        'utf8'
    )
);

// Populate the database
const seedDB = async () => {
    try {
        await mongoose.connection.asPromise();

        await Trip.deleteMany({});
        await Trip.insertMany(trips);

        console.log('Trips successfully loaded into MongoDB');

        const results = await Trip.find({});
        console.log(JSON.stringify(results, null, 2));
    } catch (err) {
        console.error('Error loading trips:', err);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedDB();
