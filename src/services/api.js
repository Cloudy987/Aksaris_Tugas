// src/services/api.js
// Helper untuk call API endpoints

const API_BASE = '/api'

// Helper function untuk handle fetch
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  }
  
  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  }
  
  try {
    const response = await fetch(url, config)
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.error || `HTTP error! status: ${response.status}`)
    }
    
    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// ============ AUTH APIs ============

export async function login(email, password) {
  return fetchAPI('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export async function register(name, email, password) {
  return fetchAPI('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
}

// ============ PROMPTS APIs ============

export async function getPrompts(category = null) {
  const query = category ? `?category=${encodeURIComponent(category)}` : ''
  return fetchAPI(`/prompts${query}`)
}

// ============ WRITINGS APIs ============

export async function getWritings(userId, isPublished = null) {
  let query = `?userId=${userId}`
  if (isPublished !== null) {
    query += `&isPublished=${isPublished}`
  }
  return fetchAPI(`/writings${query}`)
}

export async function createWriting(data) {
  return fetchAPI('/writings', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function updateWriting(data) {
  return fetchAPI('/writings', {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteWriting(id) {
  return fetchAPI(`/writings?id=${id}`, {
    method: 'DELETE',
  })
}

export async function saveDraft(data) {
  return fetchAPI('/writings/save', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

// ============ HELPER untuk localStorage fallback ============
// Jika API gagal, bisa fallback ke localStorage (opsional)

export function getFromLocalStorage(key) {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch (error) {
    console.error('localStorage error:', error)
    return null
  }
}

export function saveToLocalStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.error('localStorage error:', error)
    return false
  }
}
