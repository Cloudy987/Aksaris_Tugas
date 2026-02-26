// api/writings/index.js
// Endpoint untuk CRUD writings

import { getDb, handleError, validateRequired } from '../db.js'

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  
  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }
  
  const sql = getDb()
  
  try {
    // GET - List writings
    if (req.method === 'GET') {
      const { userId, isPublished } = req.query
      
      if (!userId) {
        return res.status(400).json({ error: 'userId is required' })
      }
      
      let writings
      
      if (isPublished !== undefined) {
        const published = isPublished === 'true'
        writings = await sql`
          SELECT 
            w.*,
            p.text as prompt_text
          FROM writings w
          LEFT JOIN prompts p ON w.prompt_id = p.id
          WHERE w.user_id = ${userId} AND w.is_published = ${published}
          ORDER BY w.updated_at DESC
        `
      } else {
        writings = await sql`
          SELECT 
            w.*,
            p.text as prompt_text
          FROM writings w
          LEFT JOIN prompts p ON w.prompt_id = p.id
          WHERE w.user_id = ${userId}
          ORDER BY w.updated_at DESC
        `
      }
      
      return res.status(200).json({
        success: true,
        writings: writings.map(w => ({
          id: w.id,
          userId: w.user_id,
          title: w.title,
          content: w.content,
          category: w.category,
          isPublished: w.is_published,
          promptId: w.prompt_id,
          promptText: w.prompt_text,
          createdAt: w.created_at,
          updatedAt: w.updated_at,
          publishedAt: w.published_at
        }))
      })
    }
    
    // POST - Create new writing
    if (req.method === 'POST') {
      const { userId, title, content, category, promptId, isPublished } = req.body
      
      const validation = validateRequired({ userId }, ['userId'])
      if (!validation.valid) {
        return res.status(400).json({ error: validation.message })
      }
      
      const result = await sql`
        INSERT INTO writings (user_id, title, content, category, prompt_id, is_published)
        VALUES (
          ${userId},
          ${title || 'Tanpa Judul'},
          ${content || ''},
          ${category || 'Fiksi'},
          ${promptId || null},
          ${isPublished || false}
        )
        RETURNING *
      `
      
      const writing = result[0]
      
      return res.status(201).json({
        success: true,
        writing: {
          id: writing.id,
          userId: writing.user_id,
          title: writing.title,
          content: writing.content,
          category: writing.category,
          isPublished: writing.is_published,
          promptId: writing.prompt_id,
          createdAt: writing.created_at,
          updatedAt: writing.updated_at
        }
      })
    }
    
    // PUT - Update writing
    if (req.method === 'PUT') {
      const { id, title, content, category, isPublished } = req.body
      
      const validation = validateRequired({ id }, ['id'])
      if (!validation.valid) {
        return res.status(400).json({ error: validation.message })
      }
      
      const result = await sql`
        UPDATE writings
        SET 
          title = COALESCE(${title}, title),
          content = COALESCE(${content}, content),
          category = COALESCE(${category}, category),
          is_published = COALESCE(${isPublished}, is_published),
          updated_at = CURRENT_TIMESTAMP,
          published_at = CASE 
            WHEN ${isPublished} = true AND published_at IS NULL 
            THEN CURRENT_TIMESTAMP 
            ELSE published_at 
          END
        WHERE id = ${id}
        RETURNING *
      `
      
      if (result.length === 0) {
        return res.status(404).json({ error: 'Writing not found' })
      }
      
      const writing = result[0]
      
      return res.status(200).json({
        success: true,
        writing: {
          id: writing.id,
          userId: writing.user_id,
          title: writing.title,
          content: writing.content,
          category: writing.category,
          isPublished: writing.is_published,
          createdAt: writing.created_at,
          updatedAt: writing.updated_at,
          publishedAt: writing.published_at
        }
      })
    }
    
    // DELETE - Delete writing
    if (req.method === 'DELETE') {
      const { id } = req.query
      
      if (!id) {
        return res.status(400).json({ error: 'id is required' })
      }
      
      await sql`
        DELETE FROM writings
        WHERE id = ${id}
      `
      
      return res.status(200).json({
        success: true,
        message: 'Writing deleted successfully'
      })
    }
    
    return res.status(405).json({ error: 'Method not allowed' })
    
  } catch (error) {
    return res.status(500).json(handleError(error))
  }
}
