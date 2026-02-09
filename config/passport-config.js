var passport = require('passport');
var BearerStrategy = require('passport-http-bearer').Strategy;
var User = require('../models/userModel');
var jwt = require('jsonwebtoken');

var {
  ACCESS_SECRET,
} = require('../config/jwt');

passport.use(new BearerStrategy(
  async function (token, done) {
    try {
      // decode token and get_user_id, then find user in database
      var {userId} = jwt.verify(token, ACCESS_SECRET);

      var user = await User.findOne({ _id: userId });
      console.log(`BearerStrategy: User with ID ${userId} found:`, user ? 'Yes' : 'No');
      if (!user) {
        return done(null, false, { message: 'User not found' });
      }
      
      // remove password and other sensitive fields before attaching to req.user
      var userSafe = {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
      };

      return done(null, userSafe, { scope: 'all' });
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return done(null, false, { message: 'Token expired' });
      }

      if (err.name === 'JsonWebTokenError') {
        return done(null, false, { message: 'Invalid token' });
      }

      return done(err);
    }
  }
));


module.exports = { passport };