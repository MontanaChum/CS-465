
const express = require('express');
const path = require('path');
const hbs = require('hbs');

// Connect to MongoDB
require('./app_api/models/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure Handlebars
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(
    path.join(__dirname, 'app_server', 'views', 'partials')
);

// Serve public files
app.use(express.static(path.join(__dirname, 'public'), {
    index: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Import routes
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
const apiRouter = require('./app_api/routes/index');

// Configure routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/api', apiRouter);

// Start the application
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Travlr website running at http://localhost:${PORT}`);
        console.log(`MVC travel page: http://localhost:${PORT}/travel`);
        console.log(`REST API: http://localhost:${PORT}/api/trips`);
    });
}

module.exports = app;
