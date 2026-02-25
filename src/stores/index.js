import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
    isAuthenticated: false
  }),
  
  actions: {
    setUser(userData) {
      this.user = userData
      this.isAuthenticated = true
      localStorage.setItem('user', JSON.stringify(userData))
    },
    
    logout() {
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('user')
    },
    
    loadUser() {
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        this.user = JSON.parse(storedUser)
        this.isAuthenticated = true
      }
    }
  }
})

export const usePromptStore = defineStore('prompt', {
  state: () => ({
    prompts: [],
    currentPrompt: null,
    selectedCategory: 'Fiksi'
  }),
  
  actions: {
    setPrompts(prompts) {
      this.prompts = prompts
    },
    
    setCurrentPrompt(prompt) {
      this.currentPrompt = prompt
    },
    
    setCategory(category) {
      this.selectedCategory = category
    }
  },
  
  getters: {
    filteredPrompts: (state) => {
      if (!state.selectedCategory) return state.prompts
      return state.prompts.filter(p => p.category === state.selectedCategory)
    }
  }
})

export const useProjectStore = defineStore('project', {
  state: () => ({
    projects: [],
    currentProject: null
  }),
  
  actions: {
    setProjects(projects) {
      this.projects = projects
    },
    
    addProject(project) {
      this.projects.push(project)
      this.saveToLocalStorage()
    },
    
    updateProject(projectId, updates) {
      const index = this.projects.findIndex(p => p.id === projectId)
      if (index !== -1) {
        this.projects[index] = { ...this.projects[index], ...updates }
        this.saveToLocalStorage()
      }
    },
    
    deleteProject(projectId) {
      this.projects = this.projects.filter(p => p.id !== projectId)
      this.saveToLocalStorage()
    },
    
    saveToLocalStorage() {
      localStorage.setItem('projects', JSON.stringify(this.projects))
    },
    
    loadFromLocalStorage() {
      const stored = localStorage.getItem('projects')
      if (stored) {
        this.projects = JSON.parse(stored)
      }
    }
  }
})
