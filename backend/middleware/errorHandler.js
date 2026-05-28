const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // MongoDB Connection Error
  if (err.message?.includes('connect') || err.message?.includes('ECONNREFUSED')) {
    statusCode = 503;
    message = 'Database connection error. Please check MongoDB is running and .env MONGO_URI is correct.';
  }

  // Mongoose bad ObjectId
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue)[0];
    message = `${field} already exists`;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
  }

  console.error('Error:', err);

  res.status(statusCode).json({
    message,
    ...(process.env.NODE_ENV !== 'production' && { error: err.message }),
  });
};

module.exports = errorHandler;
