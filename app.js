require('dotenv').config();

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const passport = require('./app_server/config/passport');

// Connect to MongoDB.
require('./app_server/models/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Allow Angular to communicate with the API.
app.use('/api', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');

    res.header(
        'Access-Control-Allow-Headers',
        'Origin, X-Requested-With, Content-Type, Accept, Authorization'
    );

    res.header(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, DELETE, OPTIONS'
    );

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});

// Parse incoming request data.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize Passport authentication.
app.use(passport.initialize());

// Configure Handlebars.
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(
    path.join(__dirname, 'app_server', 'views', 'partials')
);

// Serve public files.
app.use(express.static(
    path.join(__dirname, 'public'), { index: false }
));

// Import routes.
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
const apiRouter = require('./app_server/routes/api');

// Configure routes.
app.use('/api', apiRouter);
app.use('/', indexRouter);
app.use('/travel', travelRouter);

// Handle authentication errors.
app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: 'Unauthorized access'
        });
    }

    next(err);
});

// Start the application.
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Travlr website running at http://localhost:${PORT}`);
        console.log(`MVC travel page: http://localhost:${PORT}/travel`);
        console.log(`REST API: http://localhost:${PORT}/api/trips`);
    });
}

module.exports = app;