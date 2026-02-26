// api/db.js
// Database connection helper untuk Neon PostgreSQL

import { neon } from '@neondatabase/serverless'

// Fungsi untuk mendapatkan koneksi database
export function getDb() {
  const connectionString = process.env.VITE_NEON_DATABASE_URL
  
  if (!connectionString) {
    throw new Error('VITE_NEON_DATABASE_URL environment variable is not set')
  }
  
  return neon(connectionString)
}

// Helper function untuk handle errors
export function handleError(error) {
  console.error('Database error:', error)
  return {
    error: true,
    message: error.message || 'Database error occurred'
  }
}

// Helper untuk validasi required fields
export function validateRequired(data, fields) {
  const missing = []
  
  for (const field of fields) {
    if (!data[field]) {
      missing.push(field)
    }
  }
  
  if (missing.length > 0) {
    return {
      valid: false,
      message: `Missing required fields: ${missing.join(', ')}`
    }
  }
  
  return { valid: true }
}
