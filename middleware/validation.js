var { validationResult } = require('express-validator');

/**
 * Sends 400 with a consistent JSON shape when validation fails.
 * Call after validation middleware; otherwise continues to next handler.
 */
function handleValidationErrors(req, res, next) {
  var result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: result.array(),
    });
  }
  next();
}

module.exports = handleValidationErrors;
