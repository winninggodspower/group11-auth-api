var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors')

var indexRouter = require('./routes/index');
var authRouter = require('./routes/authRoutes');
const ensureDbConnection = require('./middleware/database');

var app = express();

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors())

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use('/', indexRouter);
app.use('/auth', ensureDbConnection, authRouter);
app.use(express.static(path.join(__dirname, 'public')));

module.exports = app;
