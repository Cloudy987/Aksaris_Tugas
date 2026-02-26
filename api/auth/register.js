// api/auth/register.js
// Endpoint untuk register user baru

import { getDb, handleError, validateRequired } from '../db.js'

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  
  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  
  try {
    const { name, email, password } = req.body
    
    // Validasi input
    const validation = validateRequired({ name, email, password }, ['name', 'email', 'password'])
    if (!validation.valid) {
      return res.status(400).json({ error: validation.message })
    }
    
    const sql = getDb()
    
    // Cek apakah email sudah terdaftar
    const existing = await sql`
      SELECT id FROM users WHERE email = ${email}
    `
    
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already registered' })
    }
    
    // NOTE: Dalam production, hash password dengan bcrypt!
    // Untuk sekarang simplified
    const passwordHash = password // JANGAN LAKUKAN INI DI PRODUCTION!
    
    // Insert user baru
    const result = await sql`
      INSERT INTO users (name, email, password_hash, bio)
      VALUES (${name}, ${email}, ${passwordHash}, 'Penulis yang sedang mencari inspirasi di setiap kata.')
      RETURNING id, name, email, avatar, bio, created_at
    `
    
    const user = result[0]
    
    return res.status(201).json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
        createdAt: user.created_at
      }
    })
    
  } catch (error) {
    return res.status(500).json(handleError(error))
  }
}
