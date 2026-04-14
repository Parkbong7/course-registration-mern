// middleware/authMiddleware.js
// Protects routes by verifying the JWT token

const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * protect — verifies JWT token from the Authorization header.
 * If valid, attaches the user object to req.user and calls next().
 * If invalid or missing, returns a 401 Unauthorized response.
 */
const protect = async (req, res, next) => {
  let token;

  // JWT is sent as: Authorization: Bearer <token>
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // Extract token from "Bearer <token>"
      token = req.headers.authorization.split(" ")[1];

      // Verify token and decode payload
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to request (exclude password field)
      req.user = await User.findById(decoded.id).select("-password");

      next(); // Token is valid — proceed to the route handler
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

/**
 * authorizeRoles — restricts access to specific roles.
 * Usage: authorizeRoles("ADMIN") or authorizeRoles("ADMIN", "STUDENT")
 */
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Role '${req.user.role}' is not authorized for this action.`,
      });
    }
    next();
  };
};

module.exports = { protect, authorizeRoles };
