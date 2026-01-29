const messages = require('../constants/messages');

const errorHandler = (err, req, res, next) => {
  console.error(err);

  let statusCode = err.statusCode || 500;
  let message = err.message || messages.GENERAL.SERVER_ERROR;
  let details;

  // Handle bad ObjectId values
  if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Resource not found';
  }

  // Handle duplicate key errors
  if (err.code && err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate field value entered';
    details = err.keyValue;
  }

  // Handle validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    const validationErrors = Object.values(err.errors).map((val) => val.message);
    message = messages.GENERAL.VALIDATION_ERROR;
    details = validationErrors;
  }

  const response = {
    success: false,
    message
  };

  if (details) {
    response.details = details;
  }

  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
