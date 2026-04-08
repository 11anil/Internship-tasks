import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import auth from '../middleware/auth.js';
import { sendWelcomeEmail } from '../utils/emailService.js';


const router = express.Router();

// ==========================================
// User Authentication Routes
// ==========================================

// 1. Signup Route
router.post('/signup', async (req, res) => {
  console.log('--- Signup Request Received ---');
  console.log('Email:', req.body.email);
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = await User.create({
      email,
      password: hashedPassword,
      name,
    });

    res.status(201).json({ 
      message: 'User created successfully', 
      user: { id: newUser.id, email: newUser.email, name: newUser.name }
    });

    // Send welcome email (asynchronous, doesn't block response)
    sendWelcomeEmail(email, name).catch(err => console.error('Delayed email error:', err));
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ 
      message: 'Server error during signup',
      error: error.message
    });
  }
});

// 2. Login Route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1d' }
    );

    // Set token in HttpOnly cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    res.status(200).json({ 
      message: 'Login successful', 
      user: { id: user.id, email: user.email, name: user.name } 
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// 3. Logout Route
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.status(200).json({ message: 'Logout successful' });
});

// 4. Get Current User (Me) Route
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ user });
  } catch (error) {
    console.error('Me error:', error);
    res.status(500).json({ message: 'Server error fetching user' });
  }
});

// ==========================================
// Profile CRUD Routes (Protected)
// ==========================================

// 5. Get Profile (Read)
router.get('/profile', auth, async (req, res) => {
  try {
    // User ID is extracted from the JWT token via auth middleware
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error fetching profile' });
  }
});

// 6. Update Profile (Update)
router.put('/profile', auth, async (req, res) => {
  try {
    // User ID is extracted from the JWT token via auth middleware
    const userId = req.user.id;
    const { name, email, password } = req.body;
    let updateData = {};

    if (name) updateData.name = name;
    if (email) updateData.email = email;
    
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const updatedUser = await User.update(userId, updateData);

    res.status(200).json({ 
      message: 'Profile updated successfully', 
      user: { id: updatedUser.id, email: updatedUser.email, name: updatedUser.name } 
    });
  } catch (error) {
    if (error.code === 'P2002' && error.meta?.target?.includes('email')) {
      return res.status(409).json({ message: 'Email already in use' });
    }
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error updating profile' });
  }
});

// 7. Delete Profile (Delete)
router.delete('/profile', auth, async (req, res) => {
  try {
    // User ID is extracted from the JWT token via auth middleware
    const userId = req.user.id;
    await User.delete(userId);
    res.status(200).json({ message: 'Profile deleted successfully' });
  } catch (error) {
    console.error('Delete profile error:', error);
    res.status(500).json({ message: 'Server error deleting profile' });
  }
});

export default router;
