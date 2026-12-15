const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    name: {
        type: String,
        required: true
    },
    hash: {
        type: String,
        required: true,
        select: false
    },
    salt: {
        type: String,
        required: true,
        select: false
    }
});

userSchema.methods.setPassword = function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');

    this.hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        600000,
        64,
        'sha256'
    ).toString('hex');
};

userSchema.methods.validPassword = function(password) {
    const hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        600000,
        64,
        'sha256'
    );

    return crypto.timingSafeEqual(
        Buffer.from(this.hash, 'hex'),
        hash
    );
};

userSchema.methods.generateJwt = function() {
    return jwt.sign(
        {
            sub: this._id.toString(),
            email: this.email,
            name: this.name
        },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: '1h'
        }
    );
};

module.exports = mongoose.model('User', userSchema);