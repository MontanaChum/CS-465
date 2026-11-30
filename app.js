const express = require('express');
const path = require('path');
const hbs = require('hbs');

// Connect to MongoDB.
require('./app_server/models/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure Handlebars.
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Serve public files.
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// Import routes.
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');

// Configure routes.
app.use('/', indexRouter);
app.use('/travel', travelRouter);

// Start the application.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Travlr website running at http://localhost:${PORT}`);
    console.log(`MVC travel page: http://localhost:${PORT}/travel`);
  });
}

module.exports = app;