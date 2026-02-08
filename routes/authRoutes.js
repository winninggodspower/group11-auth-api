var express = require('express');
var router = express.Router();
var handleValidationErrors = require('../middleware/validation');
var authController = require('../controllers/authController');
var { registerValidation, loginValidation, refreshValidation } = require('../validators/authValidators');

/** POST /auth/register — Body: { fullName, email, password } */
router.post('/register', registerValidation, handleValidationErrors, authController.register);

/** POST /auth/login — Body: { email, password } */
router.post('/login', loginValidation, handleValidationErrors, authController.login);

/** POST /auth/refresh — Body: { refreshToken } or Authorization: Bearer <refreshToken> */
router.post('/refresh', refreshValidation, handleValidationErrors, authController.refresh);

module.exports = router;
