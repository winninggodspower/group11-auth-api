var bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');
var User = require('../models/userModel');
var {
  ACCESS_SECRET,
  REFRESH_SECRET,
  ACCESS_EXPIRES,
  REFRESH_EXPIRES,
  expiresInSeconds,
} = require('../config/jwt');

async function register(req, res) {
  var { fullName, email, password } = req.body;

  try {
    var existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    var hashedPassword = await bcrypt.hash(password, 10);
    var user = await User.create({ fullName, email, password: hashedPassword });
    res.status(201).json({
      message: 'Registration successful',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Registration failed' });
  }
}

async function login(req, res) {
  try {
    var { email, password } = req.body;
    var user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    var accessToken = jwt.sign(
      { userId: user._id.toString(), type: 'access' },
      ACCESS_SECRET,
      { expiresIn: ACCESS_EXPIRES }
    );
    
    var refreshToken = jwt.sign(
      { userId: user._id.toString(), type: 'refresh' },
      REFRESH_SECRET,
      { expiresIn: REFRESH_EXPIRES }
    );

    res.json({
      message: 'Login successful',
      accessToken,
      refreshToken,
      expiresIn: expiresInSeconds(ACCESS_EXPIRES),
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Login failed' });
  }
}

function refresh(req, res) {
  try {
    var payload = jwt.verify(req.refreshToken, REFRESH_SECRET);
    if (payload.type !== 'refresh') {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    var accessToken = jwt.sign(
      { userId: payload.userId, type: 'access' },
      ACCESS_SECRET,
      { expiresIn: ACCESS_EXPIRES }
    );

    res.json({
      accessToken,
      expiresIn: expiresInSeconds(ACCESS_EXPIRES),
    });
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Refresh token expired' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }
    console.error('Refresh error:', err);
    res.status(500).json({ message: 'Token refresh failed' });
  }
}

function profile(req, res) {
  return res.json(
    req.user
  );
}

module.exports = { register, login, refresh, profile };
