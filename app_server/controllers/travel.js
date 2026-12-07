
const tripsEndpoint = `http://localhost:${process.env.PORT || 3000}/api/trips`;

const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};

// Retrieve trip information from the REST API
const travel = async (req, res) => {
    try {
        const response = await fetch(tripsEndpoint, options);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways - Travel',
            trips: trips
        });

    } catch (err) {
        console.error('Error retrieving trips:', err);
        res.status(500).send('Unable to retrieve trips');
    }
};

module.exports = { travel };
