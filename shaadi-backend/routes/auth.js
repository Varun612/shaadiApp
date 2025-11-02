// routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();
const Vendor = require('../models/Vendor');

router.get('/users', async(req,res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch(error) {
    res.status(500).json({ message: 'Error fetching users', error });
  }
});

router.get('/signup', (req, res) => {
  res.send('Signup works, but use POST instead!');
});

router.get('/login', (req, res) => {
  res.send('Login works, but use POST instead!');
});


// Signup Route
router.post('/signup', async (req, res) => {
  const { username, email, password, role='user' } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      username,
      email,
      role,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({ message: 'User created successfully.' });
  } catch (error) {
    console.error("Signup Error:", error);//add this line
    res.status(500).json({ message: 'Server error', error });
  }
});

// Login Route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'User not found!' });

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials!' });

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    res.json({ 
      userData: {
        name: user.username,
        email: user.email,
        role: user.role,
        token: token,
      },
       });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

//Middleware to authenticate JWT
function authenticateToken(req,res,next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if(!token) return res.status(401).json({ message: 'Token not provided'});

  jwt.verify(token, process.env.JWT_SECRET, (err,user) => {
    if(err) {
      console.log("JWT Verification failed:", err);
      return res.status(403).json({ message: 'Invalid token'});
    }
    console.log("JWT Verification failed:", err);
    req.user = user;
    next();
  });
}

//Add this route
router.get('/me', authenticateToken, async(req,res) => {
  try {
    console.log("Decoded user from token:", req.user);
    const user = await User.findById(req.user.id).select('-password');
     if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
     res.json(user);
  } catch(error) {
    res.status(500).json({ message: 'Server error', error});
  }
});

router.get('/category/:category', async (req,res) => {
  const category = req.params.category;
  // Fetch vendors from the database based on the category
  const vendors = await Vendor.find({ category });
  res.json(vendors);
});


module.exports = router;
