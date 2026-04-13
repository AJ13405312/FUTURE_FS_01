// ============================================
//  AJ PORTFOLIO — Backend Server (Node.js + Express)
//  Handles: Contact form, email notifications, DB storage
// ============================================

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- MIDDLEWARE ----
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// ============================================
//  DATABASE SETUP (MongoDB OR MySQL — choose one)
// ============================================

// --- OPTION A: MongoDB (default) ---
let Message; // Mongoose model — set up below if DB_TYPE=mongo

if (process.env.DB_TYPE === 'mongo') {
  const mongoose = require('mongoose');

  mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }).then(() => {
    console.log('✅ Connected to MongoDB');
  }).catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
  });

  const messageSchema = new mongoose.Schema({
    name: String,
    email: String,
    subject: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
  });

  Message = mongoose.model('Message', messageSchema);
}

// --- OPTION B: MySQL ---
let mysqlDb;

if (process.env.DB_TYPE === 'mysql') {
  const mysql = require('mysql2/promise');

  (async () => {
    mysqlDb = await mysql.createConnection({
      host: process.env.MYSQL_HOST || 'localhost',
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE
    });

    await mysqlDb.execute(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100),
        subject VARCHAR(200),
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ Connected to MySQL');
  })().catch(err => {
    console.error('❌ MySQL connection error:', err.message);
  });
}

// ============================================
//  EMAIL TRANSPORTER (Nodemailer)
// ============================================
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ============================================
//  ROUTES
// ============================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AJ Portfolio API is running 🚀' });
});

// ---- POST /api/contact ----
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  try {
    // 1. Save to database
    if (process.env.DB_TYPE === 'mongo' && Message) {
      await Message.create({ name, email, subject, message });
    } else if (process.env.DB_TYPE === 'mysql' && mysqlDb) {
      await mysqlDb.execute(
        'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
        [name, email, subject || '', message]
      );
    }

    // 2. Send email notification to you (AJ)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const notifyMail = {
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.NOTIFY_EMAIL || process.env.EMAIL_USER,
        subject: `📬 New message from ${name}: ${subject || 'Portfolio Contact'}`,
        html: `
          <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 24px; background: #fdf8f2; border-radius: 12px;">
            <h2 style="color: #e8704a; margin-bottom: 16px;">New Portfolio Message 🎉</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Subject:</strong> ${subject || '—'}</p>
            <hr style="border: 1px solid #e8ddd2; margin: 16px 0;" />
            <p><strong>Message:</strong></p>
            <p style="background: white; padding: 16px; border-radius: 8px; color: #5c3d2e;">${message}</p>
          </div>
        `
      };

      // 3. Send confirmation email to the person who contacted you
      const confirmMail = {
        from: `"AJ | Developer" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Got your message, ${name}! ✅`,
        html: `
          <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 24px; background: #fdf8f2; border-radius: 12px;">
            <h2 style="color: #e8704a;">Hey ${name}, thanks for reaching out! 👋</h2>
            <p style="color: #7a6357;">I received your message and I'll get back to you as soon as I can — usually within 24–48 hours.</p>
            <hr style="border: 1px solid #e8ddd2; margin: 16px 0;" />
            <p style="color: #5c3d2e;"><strong>Your message:</strong></p>
            <p style="background: white; padding: 16px; border-radius: 8px; color: #7a6357;">${message}</p>
            <br/>
            <p style="color: #7a6357;">Talk soon,<br/><strong>AJ</strong><br/>Full Stack Developer in Training</p>
          </div>
        `
      };

      await Promise.all([
        transporter.sendMail(notifyMail),
        transporter.sendMail(confirmMail)
      ]);
    }

    res.json({ success: true, message: 'Message received! Thanks for reaching out.' });

  } catch (err) {
    console.error('Contact form error:', err);
    res.status(500).json({ error: 'Server error. Please try again or email me directly.' });
  }
});

// ---- GET /api/messages (admin — protect this in production!) ----
app.get('/api/messages', async (req, res) => {
  // TODO: Add authentication middleware before going live
  try {
    let messages = [];

    if (process.env.DB_TYPE === 'mongo' && Message) {
      messages = await Message.find().sort({ createdAt: -1 });
    } else if (process.env.DB_TYPE === 'mysql' && mysqlDb) {
      const [rows] = await mysqlDb.execute('SELECT * FROM messages ORDER BY created_at DESC');
      messages = rows;
    }

    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Could not fetch messages.' });
  }
});

// Catch-all: serve frontend for any unmatched route (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ---- START SERVER ----
app.listen(PORT, () => {
  console.log(`\n🚀 AJ Portfolio server running at http://localhost:${PORT}`);
  console.log(`📦 DB Type: ${process.env.DB_TYPE || 'none (set DB_TYPE in .env)'}`);
  console.log(`📧 Email: ${process.env.EMAIL_USER ? 'configured ✅' : 'not configured ⚠️'}\n`);
});
