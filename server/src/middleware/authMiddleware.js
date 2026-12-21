
import jwt from 'jsonwebtoken';

// Protect routes using JWT authentication
export const protect = (req, res, next) => {

  // Check JWT secret configuration
  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is not configured');

    return res.status(500).json({
      message: 'Server configuration error',
    });
  }

  // Read Authorization header
  const authHeader = req.headers.authorization;

  // Check Bearer token format
  if (!authHeader) {
    return res.status(401).json({
      message: 'Not authorized, no token provided',
    });
  }

  const parts = authHeader.split(' ');

  if (
    parts.length !== 2 ||
    parts[0] !== 'Bearer' ||
    !parts[1]
  ) {
    return res.status(401).json({
      message: 'Invalid authorization format',
    });
  }

  const token = parts[1];

  try {
    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Validate decoded user ID
    if (
      !decoded ||
      typeof decoded.id !== 'string' ||
      !/^[0-9a-fA-F]{24}$/.test(decoded.id)
    ) {
      return res.status(401).json({
        message: 'Invalid token',
      });
    }

    // Attach user ID to request
    req.user = {
      id: decoded.id,
    };

    next();

  } catch (error) {

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        message: 'Token expired, please log in again',
      });
    }

    return res.status(401).json({
      message: 'Invalid token',
    });
  }
};
