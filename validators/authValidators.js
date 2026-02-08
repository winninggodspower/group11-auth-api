var { body } = require('express-validator');

/**
 * Validation schema for POST /auth/register
 * Body: { fullName, email, password }
 */
var registerValidation = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('fullName is required')
    .isLength({ max: 255 })
    .withMessage('fullName must be at most 255 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('email is required')
    .isEmail()
    .withMessage('email must be a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('password is required')
    .isLength({ min: 8 })
    .withMessage('password must be at least 8 characters'),
];

/**
 * Validation schema for POST /auth/login
 * Body: { email, password }
 */
var loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('email is required')
    .isEmail()
    .withMessage('email must be valid')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('password is required'),
];

/**
 * Validation schema for POST /auth/refresh
 * Body: { refreshToken } or Authorization: Bearer <refreshToken>
 */
var refreshValidation = [
  body()
    .custom(function (_, { req }) {
      var token =
        req.body.refreshToken ||
        (req.headers.authorization && req.headers.authorization.replace(/^Bearer\s+/i, '').trim());
      if (!token) {
        throw new Error('Missing refresh token. Send refreshToken in body or Authorization: Bearer <token>');
      }
      req.refreshToken = token;
      return true;
    }),
];

module.exports = {
  registerValidation,
  loginValidation,
  refreshValidation,
};
