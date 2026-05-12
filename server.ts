
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import session from "express-session";
import bcrypt from "bcryptjs";
import { initDatabase } from "./database/setup.ts";

// Extend session type
declare module "express-session" {
  interface SessionData {
    providerId: number;
    adminId: number;
  }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  const db = await initDatabase();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(session({
    secret: 'localconnect-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true if using https
  }));

  // --- API ROUTES ---

  // Auth Middleware
  const isProvider = (req, res, next) => {
    if (req.session.providerId) next();
    else res.status(401).json({ error: 'Unauthorized' });
  };

  const isAdmin = (req, res, next) => {
    if (req.session.adminId) next();
    else res.status(401).json({ error: 'Unauthorized' });
  };

  // 1. PUBLIC SEARCH
  app.get("/api/services", async (req, res) => {
    const { category, pincode, query } = req.query;
    let sql = `
      SELECT p.id, p.name, p.phone, p.experience, p.city, p.pincode, p.description, p.profile_image, p.is_verified, c.name as category 
      FROM providers p
      JOIN categories c ON p.category_id = c.id
      WHERE p.status = 'approved'
    `;
    const params: any[] = [];

    if (category) {
      sql += " AND c.id = ?";
      params.push(category);
    }
    if (pincode) {
      sql += " AND p.pincode = ?";
      params.push(pincode);
    }
    if (query) {
      sql += " AND (p.name LIKE ? OR p.description LIKE ? OR p.city LIKE ?)";
      const q = `%${query}%`;
      params.push(q, q, q);
    }

    const providers = await db.all(sql, params);
    
    // For each provider, get average rating
    for (const p of providers) {
      const rating = await db.get("SELECT AVG(rating) as avg_rating FROM reviews WHERE provider_id = ?", [p.id]);
      p.rating = rating.avg_rating || 0;
    }

    res.json(providers);
  });

  app.get("/api/categories", async (req, res) => {
    const categories = await db.all("SELECT * FROM categories");
    res.json(categories);
  });

  // 2. PROVIDER AUTH
  app.post("/api/provider/register", async (req, res) => {
    const { name, email, phone, password, category_id, pincode, city, address, experience, description } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      await db.run(
        `INSERT INTO providers (name, email, phone, password, category_id, pincode, city, address, experience, description) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [name, email, phone, hashedPassword, category_id, pincode, city, address, experience, description]
      );
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post("/api/provider/login", async (req, res) => {
    const { email, password } = req.body;
    const provider = await db.get("SELECT * FROM providers WHERE email = ?", [email]);
    if (provider && await bcrypt.compare(password, provider.password)) {
      req.session.providerId = provider.id;
      res.json({ success: true, provider: { id: provider.id, name: provider.name } });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  // 3. REVIEWS
  app.post("/api/reviews", async (req, res) => {
    const { provider_id, rating, comment, user_phone } = req.body;
    // Basic anti-spam: one review per phone per provider
    const existing = await db.get("SELECT id FROM reviews WHERE provider_id = ? AND user_phone = ?", [provider_id, user_phone]);
    if (existing) {
      return res.status(400).json({ error: "You have already reviewed this provider" });
    }
    await db.run(
      "INSERT INTO reviews (provider_id, rating, comment, user_phone) VALUES (?, ?, ?, ?)",
      [provider_id, rating, comment, user_phone]
    );
    res.json({ success: true });
  });

  app.get("/api/provider/profile", isProvider, async (req, res) => {
    const provider = await db.get("SELECT * FROM providers WHERE id = ?", [req.session.providerId]);
    res.json(provider);
  });

  app.post("/api/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  // Admin Routes
  app.post("/api/admin/login", async (req, res) => {
    const { username, password } = req.body;
    const admin = await db.get("SELECT * FROM admins WHERE username = ?", [username]);
    if (admin && await bcrypt.compare(password, admin.password)) {
      req.session.adminId = admin.id;
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid admin credentials" });
    }
  });

  app.get("/api/admin/providers", isAdmin, async (req, res) => {
    const providers = await db.all(`
      SELECT p.*, c.name as category 
      FROM providers p 
      JOIN categories c ON p.category_id = c.id
    `);
    res.json(providers);
  });

  app.post("/api/admin/approve", isAdmin, async (req, res) => {
    const { id, status } = req.body;
    await db.run("UPDATE providers SET status = ?, is_verified = ? WHERE id = ?", [status, status === 'approved' ? 1 : 0, id]);
    res.json({ success: true });
  });

  app.get("/api/stats", async (req, res) => {
    const providers = await db.get("SELECT COUNT(*) as count FROM providers");
    const categories = await db.get("SELECT COUNT(*) as count FROM categories");
    const reviews = await db.get("SELECT COUNT(*) as count FROM reviews");
    res.json({
      providers: providers.count,
      categories: categories.count,
      reviews: reviews.count,
      users: 154 // Mocked for display
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
