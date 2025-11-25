const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcryptjs = require('bcryptjs');

dotenv.config();

const Product = require('./models/Product');
const User = require('./models/User');

const app = express();

// Enable CORS for all routes with specific configuration
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// A small in-memory fallback dataset so the API works even without a MongoDB URI.
let inMemoryProducts = [
  { name: 'Classic Sofa', description: 'Comfortable 3-seater', price: 499.99, inStock: true },
  { name: 'Oak Dining Table', description: 'Seats 6', price: 799.0, inStock: true },
  { name: 'Reading Lamp', description: 'LED desk lamp', price: 49.5, inStock: false },
];

let mongooseConnected = false;

async function connectMongo() {
  if (!MONGODB_URI) return;
  try {
    await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    mongooseConnected = true;
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
  }
}

connectMongo();

// GET /api/products - returns products (from MongoDB when available, otherwise in-memory)
app.get('/api/products', async (req, res) => {
  if (mongooseConnected) {
    try {
      const products = await Product.find().sort({ createdAt: -1 }).lean();
      return res.json(products);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch products' });
    }
  }

  return res.json(inMemoryProducts);
});

// POST /api/products - create a new product
app.post('/api/products', async (req, res) => {
  const { name, description, price, inStock } = req.body;
  if (mongooseConnected) {
    try {
      const p = new Product({ name, description, price, inStock });
      await p.save();
      return res.status(201).json(p);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to create product' });
    }
  }

  const newProduct = { name, description, price, inStock };
  inMemoryProducts.unshift(newProduct);
  return res.status(201).json(newProduct);
});

// POST /api/register - user registration
app.post('/api/register', async (req, res) => {
  const { name, dob, phone, email, password, userType } = req.body;

  // Basic validation
  if (!name || !dob || !phone || !email || !password || !userType) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Create new user
    const newUser = new User({
      name,
      dob,
      phone,
      email,
      password: hashedPassword,
      userType
    });

    // Save user to database
    await newUser.save();

    // Generate a simple token (in production, use JWT)
    const token = 'token_' + newUser._id + '_' + Date.now();

    console.log(`New ${userType} registered:`, { name, email, phone });

    return res.status(201).json({
      message: 'Registration successful!',
      token: token,
      userType: userType,
      user: {
        id: newUser._id,
        name,
        email,
        phone,
        dob,
        userType
      }
    });
  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({ message: 'Registration failed: ' + err.message });
  }
});

// POST /api/login - user login
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  // Basic validation
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    // Normalize identifier and try to find user by email (case-insensitive) OR phone
    const identifier = typeof username === 'string' ? username.toLowerCase().trim() : username;
    console.log('Login attempt for identifier:', identifier);

    const user = await User.findOne({ $or: [{ email: identifier }, { phone: username }] });

    if (!user) {
      console.log('Login failed - user not found for:', identifier);
      return res.status(401).json({ message: 'User not found. Please register first.' });
    }

    // Compare passwords
    const isPasswordValid = await bcryptjs.compare(password, user.password);

    if (!isPasswordValid) {
      console.log('Login failed - invalid password for:', identifier);
      return res.status(401).json({ message: 'Invalid password' });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({ message: 'User account is inactive' });
    }

    // Generate token (in production, use JWT)
    const token = 'token_' + user._id + '_' + Date.now();

    console.log(`Login successful for user: ${username}`);

    return res.status(200).json({
      message: 'Login successful!',
      token: token,
      userType: user.userType,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        userType: user.userType
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Login failed: ' + err.message });
  }
});

// GET /api/seed - seed sample products into MongoDB (if connected)
app.get('/api/seed', async (req, res) => {
  const sample = [
    { name: 'Classic Sofa', description: 'Comfortable 3-seater', price: 499.99, inStock: true },
    { name: 'Oak Dining Table', description: 'Seats 6', price: 799.0, inStock: true },
    { name: 'Reading Lamp', description: 'LED desk lamp', price: 49.5, inStock: false },
    { name: 'Modern Armchair', description: 'Cozy accent chair', price: 249.0, inStock: true },
  ];

  if (!mongooseConnected) {
    // seed in-memory
    inMemoryProducts = sample.concat(inMemoryProducts);
    return res.json({ seeded: true, source: 'memory', products: inMemoryProducts });
  }

  try {
    await Product.insertMany(sample);
    const products = await Product.find().lean();
    return res.json({ seeded: true, source: 'mongo', products });
  } catch (err) {
    console.error('Seed error', err);
    return res.status(500).json({ error: 'Failed to seed products' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  if (!MONGODB_URI) console.log('No MONGODB_URI provided — using in-memory products');
});
