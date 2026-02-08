var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.json({
    message: "User Authentication API is running",
    group: "Group 11",
  });
});

module.exports = router;
