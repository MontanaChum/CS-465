const passport = require('passport');
const User = require('../models/user');

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            password.length < 8
        ) {
            return res.status(400).json({
                message: 'Name, email and password are required. Password must be at least 8 characters.'
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        const user = new User({
            name: name.trim(),
            email: email.trim().toLowerCase()
        });

        user.setPassword(password);
        await user.save();

        return res.status(201).json({
            token: user.generateJwt()
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        return res.status(500).json({
            message: 'Registration failed'
        });
    }
};

const login = (req, res, next) => {
    const { email, password } = req.body;

    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    passport.authenticate(
        'local',
        { session: false },
        (error, user) => {
            if (error) {
                return res.status(500).json({
                    message: 'Authentication failed'
                });
            }

            if (!user) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                });
            }

            return res.status(200).json({
                token: user.generateJwt()
            });
        }
    )(req, res, next);
};

module.exports = {
    register,
    login
};