const express = require('express');
const { v4: uuidv4 } = require('uuid');
const validator = require('validator');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// In-memory storage for users
const users = new Map();

// Validation helper function
const validateUser = (userData, isUpdate = false) => {
  const errors = [];
  
  if (!isUpdate && !userData.name) {
    errors.push('Name is required');
  } else if (userData.name && typeof userData.name !== 'string') {
    errors.push('Name must be a string');
  }
  
  if (!isUpdate && !userData.email) {
    errors.push('Email is required');
  } else if (userData.email && !validator.isEmail(userData.email)) {
    errors.push('Invalid email format');
  }
  
  if (!isUpdate && userData.age === undefined) {
    errors.push('Age is required');
  } else if (userData.age !== undefined && (!Number.isInteger(userData.age) || userData.age < 0 || userData.age > 150)) {
    errors.push('Age must be a valid integer between 0 and 150');
  }
  
  return errors;
};

// Routes

// GET /users - Get all users
app.get('/users', (req, res) => {
  const userList = Array.from(users.values());
  res.json({
    success: true,
    count: userList.length,
    data: userList
  });
});

// GET /users/:id - Get user by ID
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  
  if (!users.has(id)) {
    return res.status(404).json({
      success: false,
      error: 'User not found'
    });
  }
  
  res.json({
    success: true,
    data: users.get(id)
  });
});

// POST /users - Create new user
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;
  
  // Validate input
  const validationErrors = validateUser({ name, email, age });
  if (validationErrors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: validationErrors
    });
  }
  
  // Check if email already exists
  const existingUser = Array.from(users.values()).find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      error: 'Email already exists'
    });
  }
  
  // Create new user
  const newUser = {
    id: uuidv4(),
    name,
    email,
    age,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  users.set(newUser.id, newUser);
  
  res.status(201).json({
    success: true,
    data: newUser
  });
});

// PUT /users/:id - Update user
app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;
  
  if (!users.has(id)) {
    return res.status(404).json({
      success: false,
      error: 'User not found'
    });
  }
  
  // Validate input
  const validationErrors = validateUser({ name, email, age }, true);
  if (validationErrors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: validationErrors
    });
  }
  
  // Check if email already exists for another user
  if (email) {
    const existingUser = Array.from(users.values()).find(user => user.email === email && user.id !== id);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'Email already exists'
      });
    }
  }
  
  // Update user
  const currentUser = users.get(id);
  const updatedUser = {
    ...currentUser,
    ...(name && { name }),
    ...(email && { email }),
    ...(age !== undefined && { age }),
    updatedAt: new Date().toISOString()
  };
  
  users.set(id, updatedUser);
  
  res.json({
    success: true,
    data: updatedUser
  });
});

// DELETE /users/:id - Delete user
app.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  
  if (!users.has(id)) {
    return res.status(404).json({
      success: false,
      error: 'User not found'
    });
  }
  
  users.delete(id);
  
  res.json({
    success: true,
    message: 'User deleted successfully'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// Handle 404 for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;