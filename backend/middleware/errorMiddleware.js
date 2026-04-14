// middleware/errorMiddleware.js
// Global error handler — catches any error thrown in route handlers

/**
 * errorHandler — must be added AFTER all routes in server.js.
 * Express recognizes it as an error handler because it takes 4 arguments (err, req, res, next).
 */
const errorHandler = (err, req, res, next) => {
  // If a status code was set on the error, use it; otherwise default to 500
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  console.error(`❌ Error: ${err.message}`);

  res.status(statusCode).json({
    message: err.message,
    // Show stack trace only in development mode for debugging
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

/**
 * notFound — handles requests to undefined routes.
 * Returns a 404 error.
 */
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error); // Pass to errorHandler
};

module.exports = { errorHandler, notFound };
