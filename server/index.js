// server/index.js - FIXED VERSION
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose'); // ADD THIS LINE

// ========== INITIAL LOGGING ==========
console.log('='.repeat(60));
console.log('🚀 STARTING AUTO-CARE RENTAL SERVER');
console.log('='.repeat(60));

// Load environment variables
const envResult = dotenv.config();
if (envResult.error) {
  console.error('❌ ERROR LOADING .env FILE:', envResult.error);
} else {
  console.log('✅ .env file loaded successfully');
}

console.log('📁 Current Directory:', __dirname);
console.log('🌐 NODE_ENV:', process.env.NODE_ENV || 'development');
console.log('🔢 PORT:', process.env.PORT || 5002);
console.log('🗄️  MONGODB_URI:', process.env.MONGODB_URI ? 'Set' : 'NOT SET - Using default');
console.log('🔑 JWT_SECRET:', process.env.JWT_SECRET ? 'Set' : 'NOT SET - Using default');

const connectDB = require('./config/db');

// Try to import routes with error handling
let authRoutes, carRoutes, userRoutes, locationRoutes, bookingRoutes, paymentRoutes;
console.log('🔄 Attempting to load authRoutes...');
authRoutes = require('./routes/authRoutes');
console.log('✅ authRoutes loaded successfully');

console.log('🔄 Attempting to load carRoutes...');
carRoutes = require('./routes/carRoutes');
console.log('✅ vehicleRoutes loaded successfully');

console.log('🔄 Attempting to load userRoutes...');
userRoutes = require('./routes/userRoutes');
console.log('✅ userRoutes loaded successfully');

console.log('🔄 Attempting to load locationRoutes...');
locationRoutes = require('./routes/locationRoutes');
console.log('✅ locationRoutes loaded successfully');

console.log('🔄 Attempting to load bookingRoutes...');
bookingRoutes = require('./routes/bookingRoutes');
console.log('✅ bookingRoutes loaded successfully');

console.log('🔄 Attempting to load paymentRoutes...');
paymentRoutes = require('./routes/paymentRoutes');
console.log('✅ paymentRoutes loaded successfully');

console.log('✅ All routes imported successfully');

const app = express();

// ========== REQUEST LOGGING MIDDLEWARE ==========
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);

  // Log request body (except passwords for security)
  if (req.body && Object.keys(req.body).length > 0) {
    const loggedBody = { ...req.body };
    if (loggedBody.password) loggedBody.password = '***HIDDEN***';
    console.log('Request Body:', JSON.stringify(loggedBody, null, 2));
  }

  next();
});

// ========== CORS MIDDLEWARE ==========
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Credentials', 'true');

  if (req.method === 'OPTIONS') {
    console.log('🔄 Handling preflight request');
    return res.status(200).end();
  }

  next();
});

// ========== STRIPE WEBHOOK RAW BODY ==========
app.use('/api/payments/webhook', express.raw({ type: 'application/json' }));

// ========== BODY PARSER ==========
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Serve uploaded files
app.use('/uploads', express.static('uploads'));
console.log('✅ Body parser configured');

// ========== CONNECT TO DATABASE ==========
console.log('\n🔗 ATTEMPTING DATABASE CONNECTION...');
try {
  connectDB();
} catch (dbError) {
  console.error('💥 DATABASE CONNECTION FAILED:', dbError.message);
  console.log('⚠️  Starting server without database connection...');
}

// ========== BASIC ROUTES ==========
app.get('/', (req, res) => {
  console.log('🏠 Root endpoint hit');
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'; // FIXED

  res.json({
    success: true,
    message: '🚗 AutoCare Rental API',
    version: '1.0.0',
    status: 'online',
    timestamp: new Date().toISOString(),
    database: dbStatus
  });
});

app.get('/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'; // FIXED

  console.log('❤️  Health check - DB status:', dbStatus);

  res.json({
    status: 'OK',
    service: 'AutoCare Rental API',
    timestamp: new Date().toISOString(),
    database: dbStatus,
    uptime: process.uptime()
  });
});

// ========== TEST ENDPOINTS ==========
app.post('/api/test/register', (req, res) => {
  console.log('🧪 Test register endpoint called');
  console.log('Received data:', req.body);

  if (!req.body.email) {
    console.log('❌ Test failed: email missing');
    return res.status(400).json({
      success: false,
      message: 'Email is required'
    });
  }

  console.log('✅ Test successful');
  res.json({
    success: true,
    message: 'Test registration successful!',
    received: req.body,
    timestamp: new Date().toISOString()
  });
});

// ========== MOUNT API ROUTES ==========
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/users', userRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
console.log('✅ API routes mounted');

// ========== ERROR HANDLING ==========

// 404 - Route not found
app.use((req, res, next) => {
  console.error(`❌ 404 ERROR: Route not found - ${req.method} ${req.originalUrl}`);

  res.status(404).json({
    success: false,
    error: 'NOT_FOUND',
    message: `Cannot ${req.method} ${req.originalUrl}`,
    timestamp: new Date().toISOString(),
    suggestion: 'Check the API documentation at /'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('\n' + '🔥'.repeat(60));
  console.error('🔥 UNHANDLED SERVER ERROR');
  console.error('🔥'.repeat(60));
  console.error('Error Message:', err.message);
  console.error('Error Name:', err.name);
  console.error('Error Stack:', err.stack);
  console.error('Request URL:', req.originalUrl);
  console.error('Request Method:', req.method);
  console.error('🔥'.repeat(60) + '\n');

  const statusCode = err.statusCode || 500;
  const response = {
    success: false,
    error: err.name || 'InternalServerError',
    message: err.message || 'Something went wrong',
    timestamp: new Date().toISOString()
  };

  // Include stack trace in development
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
});

// ========== START SERVER ==========
const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
  console.log('\n' + '🎉'.repeat(60));
  console.log('✅ SERVER STARTED SUCCESSFULLY!');
  console.log('🎉'.repeat(60));
  console.log(`📡 Server URL: http://localhost:${PORT}`);
  console.log(`📚 API Docs: http://localhost:${PORT}/`);
  console.log(`❤️  Health: http://localhost:${PORT}/health`);
  console.log(`🧪 Test: http://localhost:${PORT}/api/test/register`);
  console.log('='.repeat(60) + '\n');
}).on('error', (err) => {
  console.error('\n' + '💥'.repeat(60));
  console.error('💥 FAILED TO START SERVER!');
  console.error('💥'.repeat(60));
  console.error('Error:', err.message);
  console.error('Error Code:', err.code);

  if (err.code === 'EADDRINUSE') {
    console.error('\n🔧 PORT IS ALREADY IN USE!');
    console.error(`Port ${PORT} is being used by another process.`);
    console.error('\n💡 SOLUTIONS:');
    console.error(`1. Kill the process: kill -9 $(lsof -ti:${PORT})`);
    console.error(`2. Use a different port: Set PORT=5003 in .env file`);
    console.error(`3. Find what's using it: lsof -i :${PORT}`);
  }

  process.exit(1);
});
