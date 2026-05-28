const jwt = require('jsonwebtoken');

// Dummy user for auth middleware
const DEMO_USERS = {
  'demo-user-1': {
    _id: 'demo-user-1',
    name: 'Demo User',
    email: 'demo@test.com',
    role: 'user'
  }
};

const protect = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = DEMO_USERS[decoded.id] || { _id: decoded.id, role: 'user' };
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const admin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

module.exports = { protect, admin };
