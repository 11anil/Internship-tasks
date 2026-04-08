const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Default error message and status
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = 'An internal server error occurred.';

  // Handle Prisms known errors or other specific types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = err.message;
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token. Authorization denied.';
  } else if (err.code === 'P2002') {
    // Prisma unique constraint error
    statusCode = 409;
    message = 'A record with this information already exists.';
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Only show stack trace in development mode
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

export default errorHandler;
