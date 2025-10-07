import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import { createServer } from "http";
import { setupVite } from "./vite";
import bcrypt from 'bcrypt';

dotenv.config();

const app = express();
const server = createServer(app);
const PORT = parseInt(process.env.PORT || '5000', 10);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// MySQL Database Configuration
// ==============================
let db: mysql.Pool;

async function initDatabase() {
  try {
    db = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'your_database',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    const [rows] = await db.query("SELECT NOW() as now");
    console.log("✅ Connected to MySQL Database");
    console.log("   Current Time:", (rows as any)[0].now);
  } catch (error) {
    console.error("❌ MySQL connection failed:", error);
    throw error;
  }
}

// ==============================
// Health check endpoints
// ==============================
app.get('/api', (req, res) => {
  res.json({
    status: 'OK',
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/lms/api', (req, res) => {
  res.json({
    status: 'OK',
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

// ==============================
// Auth endpoints
// ==============================
app.post(['/api/auth/login', '/lms/api/auth/login'], async (req, res) => {
  try {
    const { username, password, email } = req.body;
    const loginField = email || username;

    if (!loginField || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email/Username and password are required'
      });
    }

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ? LIMIT 1",
      [loginField]
    );

    if ((rows as any[]).length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const user = (rows as any)[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      },
      token: 'session_token_' + user.id
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// ==============================
// User Profile
// ==============================
app.get(['/api/auth/me', '/lms/api/auth/me'], async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        id: 1,
        username: 'admin',
        email: 'admin@example.com',
        role: 'admin'
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// ==============================
// Clients Endpoints
// ==============================
app.get(['/api/clients', '/lms/api/clients'], async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM clients ORDER BY created_at DESC");
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Get clients error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.post(['/api/clients', '/lms/api/clients'], async (req, res) => {
  try {
    const { name, phone, email, user_id } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Client name is required' });
    }

    const [result] = await db.query(
      "INSERT INTO clients (user_id, name, phone, email) VALUES (?, ?, ?, ?)",
      [user_id || null, name, phone || null, email || null]
    );

    res.json({
      success: true,
      data: { id: (result as any).insertId, name, phone, email, user_id }
    });
  } catch (error) {
    console.error('Create client error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.delete(['/api/clients/:id', '/lms/api/clients/:id'], async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query("DELETE FROM clients WHERE id = ?", [id]);

    if ((result as any).affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }

    res.json({ success: true, message: 'Client deleted successfully' });
  } catch (error) {
    console.error('Delete client error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// ==============================
// Licenses Endpoints
// ==============================
app.get(['/api/licenses', '/lms/api/licenses'], async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM licenses ORDER BY created_at DESC");
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Get licenses error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.post(['/api/licenses', '/lms/api/licenses'], async (req, res) => {
  try {
    const {
      user_id, client_id, tool_name, make, model, version, vendor,
      cost_per_user, quantity, total_cost, expiration_date, status
    } = req.body;

    if (!tool_name || !cost_per_user || !quantity || !total_cost || !expiration_date) {
      return res.status(400).json({ success: false, message: 'Required fields are missing' });
    }

    const [result] = await db.query(
      `INSERT INTO licenses 
        (user_id, client_id, tool_name, make, model, version, vendor, 
        cost_per_user, quantity, total_cost, expiration_date, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id || null, client_id || null, tool_name, make || null, model || null, version || null,
        vendor || null, cost_per_user, quantity, total_cost, expiration_date, status || 'active'
      ]
    );

    res.json({
      success: true,
      data: { id: (result as any).insertId, tool_name, status }
    });
  } catch (error) {
    console.error('Create license error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.delete(['/api/licenses/:id', '/lms/api/licenses/:id'], async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query("DELETE FROM licenses WHERE id = ?", [id]);

    if ((result as any).affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'License not found' });
    }

    res.json({ success: true, message: 'License deleted successfully' });
  } catch (error) {
    console.error('Delete license error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// ==============================
// Start Server
// ==============================
async function startServer() {
  try {
    await initDatabase();

    if (process.env.NODE_ENV !== "production") {
      await setupVite(app, server);
    } else {
      app.use(express.static("dist"));
    }

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
      console.log(`📊 API endpoints available at http://0.0.0.0:${PORT}/lms/api`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
