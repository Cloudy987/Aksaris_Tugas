// api/auth/login.js
// Endpoint untuk login user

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
    const { email, password } = req.body
    
    // Validasi input
    const validation = validateRequired({ email, password }, ['email', 'password'])
    if (!validation.valid) {
      return res.status(400).json({ error: validation.message })
    }
    
    const sql = getDb()
    
    // Cari user berdasarkan email
    const users = await sql`
      SELECT id, name, email, avatar, bio, created_at
      FROM users
      WHERE email = ${email}
    `
    
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }
    
    const user = users[0]
    
    // NOTE: Dalam production, Anda harus:
    // 1. Hash password dengan bcrypt
    // 2. Generate JWT token
    // Untuk sekarang, kita simplified untuk demo
    
    // Return user data (tanpa password)
    return res.status(200).json({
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
