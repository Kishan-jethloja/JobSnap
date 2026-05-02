const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import models and data for auto-seeding
const Job = require('./src/models/Job');
const jobs = require('./src/data/jobs.json');

const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Auto-seed function to populate database on first run
async function checkAndSeed() {
  try {
    const count = await Job.countDocuments();
    if (count === 0) {
      await Job.insertMany(jobs);
      console.log(`✅ Auto-seeded ${jobs.length} jobs into database`);
    } else {
      console.log(`📊 Database already contains ${count} jobs`);
    }
  } catch (err) {
    console.error('⚠️ Auto-seed error:', err.message);
  }
}

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connected successfully');
  checkAndSeed(); // Auto-seed if database is empty
})
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/resume', require('./src/routes/resume'));
app.use('/api/jobs', require('./src/routes/jobs'));
app.use('/api/premium', require('./src/routes/premium'));
app.use('/api/email', require('./src/routes/email'));
app.use('/api/gmail', require('./src/routes/gmail'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'JobSnap server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 JobSnap server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});
