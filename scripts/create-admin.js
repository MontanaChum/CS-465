require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../app_server/models/user');

require('../app_server/models/db');

async function createAdmin() {
    try {
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password || password.length < 8) {
            throw new Error('Valid admin credentials are required.');
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log('Administrator already exists.');
            return;
        }

        const user = new User({
            name: 'Travlr Administrator',
            email: email
        });

        user.setPassword(password);

        await user.save();

        console.log('Administrator created successfully.');

    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();