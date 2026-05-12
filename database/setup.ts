
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import bcrypt from 'bcryptjs';

export async function initDatabase() {
  const db = await open({
    filename: './database/localconnect.db',
    driver: sqlite3.Database
  });

  // Categories Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      icon TEXT
    )
  `);

  // Admins Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    )
  `);

  // Providers Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS providers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      password TEXT NOT NULL,
      category_id INTEGER,
      experience TEXT,
      address TEXT,
      pincode TEXT,
      city TEXT,
      description TEXT,
      profile_image TEXT,
      is_verified INTEGER DEFAULT 0,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    )
  `);

  // Reviews Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      provider_id INTEGER,
      rating INTEGER,
      comment TEXT,
      user_phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (provider_id) REFERENCES providers(id)
    )
  `);

  // Service Views (Analytics)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS service_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      provider_id INTEGER,
      view_date DATE DEFAULT (date('now')),
      count INTEGER DEFAULT 1,
      FOREIGN KEY (provider_id) REFERENCES providers(id)
    )
  `);

  // Seed initial data if empty
  const categoryCount = await db.get('SELECT COUNT(*) as count FROM categories');
  if (categoryCount.count === 0) {
    const categories = [
      'Electrician', 'Plumber', 'Mechanic', 'Carpenter', 'Tutor', 
      'Tailor', 'Painter', 'Mobile Repair', 'Cleaning', 'Gardener'
    ];
    for (const cat of categories) {
      await db.run('INSERT INTO categories (name) VALUES (?)', cat);
    }
  }

  const adminCount = await db.get('SELECT COUNT(*) as count FROM admins');
  if (adminCount.count === 0) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await db.run('INSERT INTO admins (username, email, password) VALUES (?, ?, ?)', 
      'admin', 'admin@localconnect.com', hashedPassword);
  }

  const providerCount = await db.get('SELECT COUNT(*) as count FROM providers');
  if (providerCount.count === 0) {
    const hashedPass = await bcrypt.hash('provider123', 10);
    const samples = [
      ['Rajesh Kumar', 'rajesh@example.com', '9876543210', hashedPass, 1, '10', 'Indore', '452001', 'Experienced electrician specializing in home wiring and appliance repair.', 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=400', 'approved', 1],
      ['Suresh Sharma', 'suresh@example.com', '9876543211', hashedPass, 2, '8', 'Indore', '452001', 'Professional plumber for leak fixes, bathroom fittings and pipeline installation.', 'https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=400', 'approved', 1],
      ['Amit Singh', 'amit@example.com', '9876543212', hashedPass, 3, '15', 'Indore', '452010', 'Car and bike mechanic with expert diagnostic skills.', 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=400', 'approved', 1]
    ];
    for (const s of samples) {
      await db.run(`INSERT INTO providers (name, email, phone, password, category_id, experience, city, pincode, description, profile_image, status, is_verified) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, s);
    }
  }

  return db;
}
