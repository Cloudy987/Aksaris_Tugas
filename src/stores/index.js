// src/stores/index.js
// ⚠️ FILE INI MENGGANTIKAN stores/index.js YANG LAMA
// Stores yang terintegrasi dengan Neon Database via API

import { defineStore } from 'pinia'
import * as api from '../services/api.js'

// ============ USER STORE ============
export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null
  }),
  
  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.login(email, password)
        
        if (response.success) {
          this.user = response.user
          this.isAuthenticated = true
          
          // Simpan ke localStorage untuk persistence
          localStorage.setItem('user', JSON.stringify(response.user))
          
          return { success: true }
        }
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },
    
    async register(name, email, password) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.register(name, email, password)
        
        if (response.success) {
          this.user = response.user
          this.isAuthenticated = true
          
          localStorage.setItem('user', JSON.stringify(response.user))
          
          return { success: true }
        }
      } catch (error) {
        this.error = error.message
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },
    
    logout() {
      this.user = null
      this.isAuthenticated = false
      this.error = null
      localStorage.removeItem('user')
    },
    
    loadUser() {
      // Load dari localStorage saat app start
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        try {
          this.user = JSON.parse(storedUser)
          this.isAuthenticated = true
        } catch (error) {
          console.error('Error loading user:', error)
          localStorage.removeItem('user')
        }
      }
    }
  }
})

// ============ PROMPT STORE ============
export const usePromptStore = defineStore('prompt', {
  state: () => ({
    prompts: [],
    currentPrompt: null,
    selectedCategory: 'Fiksi',
    loading: false,
    error: null
  }),
  
  actions: {
    async fetchPrompts(category = null) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.getPrompts(category)
        
        if (response.success) {
          this.prompts = response.prompts
        }
      } catch (error) {
        this.error = error.message
        console.error('Error fetching prompts:', error)
      } finally {
        this.loading = false
      }
    },
    
    setCurrentPrompt(prompt) {
      this.currentPrompt = prompt
    },
    
    setCategory(category) {
      this.selectedCategory = category
      // Fetch prompts untuk category baru
      this.fetchPrompts(category)
    }
  },
  
  getters: {
    filteredPrompts: (state) => {
      if (!state.selectedCategory) return state.prompts
      return state.prompts.filter(p => p.category === state.selectedCategory)
    }
  }
})

// ============ PROJECT/WRITINGS STORE ============
export const useProjectStore = defineStore('project', {
  state: () => ({
    projects: [],
    currentProject: null,
    loading: false,
    error: null
  }),
  
  actions: {
    async fetchProjects() {
      const userStore = useUserStore()
      
      if (!userStore.user) {
        console.error('User not logged in')
        return
      }
      
      this.loading = true
      this.error = null
      
      try {
        // Fetch drafts (unpublished writings)
        const response = await api.getWritings(userStore.user.id, false)
        
        if (response.success) {
          this.projects = response.writings.map(w => ({
            id: w.id,
            title: w.title,
            content: w.content,
            category: w.category,
            promptId: w.promptId,
            createdAt: w.createdAt,
            updatedAt: w.updatedAt
          }))
        }
      } catch (error) {
        this.error = error.message
        console.error('Error fetching projects:', error)
      } finally {
        this.loading = false
      }
    },
    
    async addProject(projectData) {
      const userStore = useUserStore()
      
      if (!userStore.user) {
        throw new Error('User not logged in')
      }
      
      this.loading = true
      this.error = null
      
      try {
        const response = await api.createWriting({
          userId: userStore.user.id,
          ...projectData,
          isPublished: false
        })
        
        if (response.success) {
          const newProject = {
            id: response.writing.id,
            title: response.writing.title,
            content: response.writing.content,
            category: response.writing.category,
            createdAt: response.writing.createdAt,
            updatedAt: response.writing.updatedAt
          }
          
          this.projects.push(newProject)
          return { success: true, project: newProject }
        }
      } catch (error) {
        this.error = error.message
        console.error('Error adding project:', error)
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },
    
    async updateProject(projectId, updates) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.updateWriting({
          id: projectId,
          ...updates
        })
        
        if (response.success) {
          const index = this.projects.findIndex(p => p.id === projectId)
          if (index !== -1) {
            this.projects[index] = {
              ...this.projects[index],
              ...updates,
              updatedAt: response.writing.updatedAt
            }
          }
          
          return { success: true }
        }
      } catch (error) {
        this.error = error.message
        console.error('Error updating project:', error)
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },
    
    async deleteProject(projectId) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.deleteWriting(projectId)
        
        if (response.success) {
          this.projects = this.projects.filter(p => p.id !== projectId)
          return { success: true }
        }
      } catch (error) {
        this.error = error.message
        console.error('Error deleting project:', error)
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },
    
    async saveDraft(draftData) {
      const userStore = useUserStore()
      
      if (!userStore.user) {
        throw new Error('User not logged in')
      }
      
      this.loading = true
      this.error = null
      
      try {
        const response = await api.saveDraft({
          userId: userStore.user.id,
          ...draftData
        })
        
        if (response.success) {
          // Update atau tambah ke projects
          const existingIndex = this.projects.findIndex(p => p.id === response.writing.id)
          
          if (existingIndex !== -1) {
            // Update existing
            this.projects[existingIndex] = {
              ...this.projects[existingIndex],
              title: response.writing.title,
              content: response.writing.content,
              category: response.writing.category,
              updatedAt: response.writing.updatedAt
            }
          } else {
            // Add new
            this.projects.push({
              id: response.writing.id,
              title: response.writing.title,
              content: response.writing.content,
              category: response.writing.category,
              createdAt: response.writing.createdAt,
              updatedAt: response.writing.updatedAt
            })
          }
          
          return { success: true, writingId: response.writing.id }
        }
      } catch (error) {
        this.error = error.message
        console.error('Error saving draft:', error)
        return { success: false, error: error.message }
      } finally {
        this.loading = false
      }
    },
    
    // Method ini tidak lagi diperlukan karena data di database
    // Tapi tetap ada untuk backward compatibility
    loadFromLocalStorage() {
      console.log('Data now loaded from database, not localStorage')
    },
    
    saveToLocalStorage() {
      console.log('Data now saved to database, not localStorage')
    }
  }
})
