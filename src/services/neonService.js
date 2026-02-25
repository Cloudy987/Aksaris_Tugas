// src/services/neonService.js
// Contoh implementasi koneksi ke Neon Database

import { neon } from '@neondatabase/serverless'

// Untuk production, gunakan environment variable
const sql = neon(import.meta.env.VITE_NEON_DATABASE_URL)

// ============ USER OPERATIONS ============

export async function createUser(userData) {
  try {
    const result = await sql`
      INSERT INTO users (name, email, password_hash, bio)
      VALUES (${userData.name}, ${userData.email}, ${userData.passwordHash}, ${userData.bio})
      RETURNING id, name, email, bio, created_at
    `
    return result[0]
  } catch (error) {
    console.error('Error creating user:', error)
    throw error
  }
}

export async function getUserByEmail(email) {
  try {
    const result = await sql`
      SELECT id, name, email, avatar, bio, created_at
      FROM users
      WHERE email = ${email}
    `
    return result[0] || null
  } catch (error) {
    console.error('Error getting user:', error)
    throw error
  }
}

export async function updateUser(userId, updates) {
  try {
    const result = await sql`
      UPDATE users
      SET 
        name = COALESCE(${updates.name}, name),
        bio = COALESCE(${updates.bio}, bio),
        avatar = COALESCE(${updates.avatar}, avatar)
      WHERE id = ${userId}
      RETURNING id, name, email, avatar, bio
    `
    return result[0]
  } catch (error) {
    console.error('Error updating user:', error)
    throw error
  }
}

// ============ PROMPT OPERATIONS ============

export async function getActivePrompts(category = null) {
  try {
    if (category) {
      return await sql`
        SELECT id, category, text, date
        FROM prompts
        WHERE is_active = true AND category = ${category}
        ORDER BY date DESC
      `
    } else {
      return await sql`
        SELECT id, category, text, date
        FROM prompts
        WHERE is_active = true
        ORDER BY date DESC
      `
    }
  } catch (error) {
    console.error('Error getting prompts:', error)
    throw error
  }
}

export async function createPrompt(promptData) {
  try {
    const result = await sql`
      INSERT INTO prompts (category, text)
      VALUES (${promptData.category}, ${promptData.text})
      RETURNING id, category, text, date
    `
    return result[0]
  } catch (error) {
    console.error('Error creating prompt:', error)
    throw error
  }
}

// ============ WRITING OPERATIONS ============

export async function createWriting(writingData) {
  try {
    const result = await sql`
      INSERT INTO writings (user_id, title, content, category, prompt_id, is_published)
      VALUES (
        ${writingData.userId},
        ${writingData.title},
        ${writingData.content},
        ${writingData.category},
        ${writingData.promptId || null},
        ${writingData.isPublished || false}
      )
      RETURNING id, title, content, category, created_at, updated_at
    `
    return result[0]
  } catch (error) {
    console.error('Error creating writing:', error)
    throw error
  }
}

export async function updateWriting(writingId, updates) {
  try {
    const result = await sql`
      UPDATE writings
      SET 
        title = COALESCE(${updates.title}, title),
        content = COALESCE(${updates.content}, content),
        category = COALESCE(${updates.category}, category),
        is_published = COALESCE(${updates.isPublished}, is_published),
        updated_at = CURRENT_TIMESTAMP,
        published_at = CASE 
          WHEN ${updates.isPublished} = true AND published_at IS NULL 
          THEN CURRENT_TIMESTAMP 
          ELSE published_at 
        END
      WHERE id = ${writingId}
      RETURNING *
    `
    return result[0]
  } catch (error) {
    console.error('Error updating writing:', error)
    throw error
  }
}

export async function getUserWritings(userId, isPublished = null) {
  try {
    if (isPublished !== null) {
      return await sql`
        SELECT w.*, p.text as prompt_text
        FROM writings w
        LEFT JOIN prompts p ON w.prompt_id = p.id
        WHERE w.user_id = ${userId} AND w.is_published = ${isPublished}
        ORDER BY w.updated_at DESC
      `
    } else {
      return await sql`
        SELECT w.*, p.text as prompt_text
        FROM writings w
        LEFT JOIN prompts p ON w.prompt_id = p.id
        WHERE w.user_id = ${userId}
        ORDER BY w.updated_at DESC
      `
    }
  } catch (error) {
    console.error('Error getting user writings:', error)
    throw error
  }
}

export async function deleteWriting(writingId) {
  try {
    await sql`
      DELETE FROM writings
      WHERE id = ${writingId}
    `
    return { success: true }
  } catch (error) {
    console.error('Error deleting writing:', error)
    throw error
  }
}

export async function getPublishedWritings(limit = 20, offset = 0) {
  try {
    return await sql`
      SELECT 
        w.id, w.title, w.content, w.category, w.published_at,
        u.name as author_name, u.avatar as author_avatar,
        p.text as prompt_text
      FROM writings w
      JOIN users u ON w.user_id = u.id
      LEFT JOIN prompts p ON w.prompt_id = p.id
      WHERE w.is_published = true
      ORDER BY w.published_at DESC
      LIMIT ${limit}
      OFFSET ${offset}
    `
  } catch (error) {
    console.error('Error getting published writings:', error)
    throw error
  }
}

// ============ STATISTICS ============

export async function getUserStats(userId) {
  try {
    const result = await sql`
      SELECT 
        COUNT(CASE WHEN is_published = true THEN 1 END) as published_count,
        COUNT(CASE WHEN is_published = false THEN 1 END) as draft_count,
        SUM(LENGTH(content)) as total_characters
      FROM writings
      WHERE user_id = ${userId}
    `
    return result[0]
  } catch (error) {
    console.error('Error getting user stats:', error)
    throw error
  }
}
