// api/writings/save.js
// Endpoint khusus untuk save draft (quick save)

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
    const { id, userId, title, content, category, promptId } = req.body
    
    const validation = validateRequired({ userId }, ['userId'])
    if (!validation.valid) {
      return res.status(400).json({ error: validation.message })
    }
    
    const sql = getDb()
    
    // Jika ada ID, update existing
    if (id) {
      const result = await sql`
        UPDATE writings
        SET 
          title = ${title || 'Tanpa Judul'},
          content = ${content || ''},
          category = ${category || 'Fiksi'},
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ${id} AND user_id = ${userId}
        RETURNING *
      `
      
      if (result.length === 0) {
        return res.status(404).json({ error: 'Writing not found or unauthorized' })
      }
      
      const writing = result[0]
      
      return res.status(200).json({
        success: true,
        message: 'Draft saved successfully',
        writing: {
          id: writing.id,
          userId: writing.user_id,
          title: writing.title,
          content: writing.content,
          category: writing.category,
          updatedAt: writing.updated_at
        }
      })
    }
    
    // Jika tidak ada ID, create new
    const result = await sql`
      INSERT INTO writings (user_id, title, content, category, prompt_id, is_published)
      VALUES (
        ${userId},
        ${title || 'Tanpa Judul'},
        ${content || ''},
        ${category || 'Fiksi'},
        ${promptId || null},
        false
      )
      RETURNING *
    `
    
    const writing = result[0]
    
    return res.status(201).json({
      success: true,
      message: 'Draft created successfully',
      writing: {
        id: writing.id,
        userId: writing.user_id,
        title: writing.title,
        content: writing.content,
        category: writing.category,
        createdAt: writing.created_at,
        updatedAt: writing.updated_at
      }
    })
    
  } catch (error) {
    return res.status(500).json(handleError(error))
  }
}
