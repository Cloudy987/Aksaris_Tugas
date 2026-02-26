// api/prompts/index.js
// Endpoint untuk mendapatkan prompts

import { getDb, handleError } from '../db.js'

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  
  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }
  
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  
  try {
    const { category } = req.query
    const sql = getDb()
    
    let prompts
    
    if (category) {
      // Get prompts by category
      prompts = await sql`
        SELECT id, category, text, date, is_active
        FROM prompts
        WHERE category = ${category} AND is_active = true
        ORDER BY date DESC
        LIMIT 10
      `
    } else {
      // Get all active prompts
      prompts = await sql`
        SELECT id, category, text, date, is_active
        FROM prompts
        WHERE is_active = true
        ORDER BY date DESC
        LIMIT 30
      `
    }
    
    return res.status(200).json({
      success: true,
      prompts: prompts.map(p => ({
        id: p.id,
        category: p.category,
        text: p.text,
        date: p.date,
        isActive: p.is_active
      }))
    })
    
  } catch (error) {
    return res.status(500).json(handleError(error))
  }
}
