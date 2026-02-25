<template>
  <div class="write-view">
    <HeaderComponent />
    
    <div class="write-container">
      <div class="write-sidebar">
        <div class="prompt-display" v-if="currentPrompt">
          <h3>Prompt</h3>
          <p class="prompt-text">{{ currentPrompt.text }}</p>
          <span class="prompt-category">{{ currentPrompt.category }}</span>
        </div>
        
        <div class="writing-stats">
          <div class="stat-item">
            <span class="stat-label">Kata</span>
            <span class="stat-value">{{ wordCount }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Karakter</span>
            <span class="stat-value">{{ charCount }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Waktu Menulis</span>
            <span class="stat-value">{{ writingTime }}</span>
          </div>
        </div>
        
        <div class="action-buttons">
          <button class="btn btn-outline" @click="saveDraft">Simpan Draft</button>
          <button class="btn btn-primary" @click="publish">Publikasikan</button>
          <button class="btn-back" @click="goBack">Kembali</button>
        </div>
      </div>
      
      <div class="editor-area">
        <input
          v-model="title"
          type="text"
          placeholder="Judul tulisan..."
          class="title-input"
        />
        
        <textarea
          v-model="content"
          placeholder="Mulai menulis di sini..."
          class="content-textarea"
          @input="updateStats"
        ></textarea>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import HeaderComponent from '../components/HeaderComponent.vue'
import { usePromptStore, useProjectStore } from '../stores'

const router = useRouter()
const route = useRoute()
const promptStore = usePromptStore()
const projectStore = useProjectStore()

const title = ref('')
const content = ref('')
const currentPrompt = computed(() => promptStore.currentPrompt)
const startTime = ref(Date.now())
const writingTime = ref('00:00')

let timeInterval = null

const wordCount = computed(() => {
  if (!content.value) return 0
  return content.value.trim().split(/\s+/).filter(word => word.length > 0).length
})

const charCount = computed(() => {
  return content.value.length
})

const updateStats = () => {
  // Stats are computed automatically
}

const updateWritingTime = () => {
  const elapsed = Math.floor((Date.now() - startTime.value) / 1000)
  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60
  writingTime.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

const saveDraft = () => {
  const projectId = route.query.projectId
  const projectData = {
    title: title.value || 'Tanpa Judul',
    content: content.value,
    category: currentPrompt.value?.category || 'Fiksi',
    updatedAt: new Date()
  }
  
  if (projectId) {
    projectStore.updateProject(parseInt(projectId), projectData)
  } else {
    const newProject = {
      id: Date.now(),
      ...projectData,
      createdAt: new Date()
    }
    projectStore.addProject(newProject)
  }
  
  alert('Draft berhasil disimpan!')
}

const publish = () => {
  if (!title.value || !content.value) {
    alert('Mohon lengkapi judul dan konten terlebih dahulu')
    return
  }
  
  // Dalam production, ini akan mengirim ke database
  saveDraft()
  alert('Tulisan berhasil dipublikasikan!')
  router.push('/')
}

const goBack = () => {
  if (content.value && !confirm('Apakah Anda yakin ingin keluar? Perubahan yang belum disimpan akan hilang.')) {
    return
  }
  router.push('/')
}

onMounted(() => {
  // Load existing project if editing
  const projectId = route.query.projectId
  if (projectId) {
    const project = projectStore.projects.find(p => p.id === parseInt(projectId))
    if (project) {
      title.value = project.title
      content.value = project.content
    }
  }
  
  // Start timer
  timeInterval = setInterval(updateWritingTime, 1000)
})

onUnmounted(() => {
  if (timeInterval) {
    clearInterval(timeInterval)
  }
})
</script>

<style scoped>
.write-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--off-white);
}

.write-container {
  display: flex;
  flex: 1;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  border-left: 4px solid var(--primary-blue);
  border-right: 4px solid var(--primary-blue);
}

.write-sidebar {
  width: 350px;
  background: var(--white);
  border-right: 4px solid var(--primary-blue);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.prompt-display {
  padding: 1.5rem;
  background: var(--accent-yellow);
  border: 3px solid var(--primary-orange);
  border-radius: var(--radius-md);
}

.prompt-display h3 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.prompt-text {
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 1rem;
  color: var(--gray-800);
}

.prompt-category {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: var(--primary-orange);
  color: var(--white);
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  font-weight: 600;
}

.writing-stats {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  background: var(--gray-100);
  border-radius: var(--radius-md);
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--gray-600);
  font-weight: 500;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-orange);
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.btn-back {
  padding: 0.75rem 1.5rem;
  background: var(--gray-200);
  color: var(--gray-700);
  font-weight: 600;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.btn-back:hover {
  background: var(--gray-300);
}

.editor-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 2rem;
  background: var(--white);
}

.title-input {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 700;
  border: none;
  outline: none;
  padding: 1rem;
  margin-bottom: 1rem;
  background: transparent;
}

.title-input::placeholder {
  color: var(--gray-400);
}

.content-textarea {
  flex: 1;
  font-size: 1.125rem;
  line-height: 1.8;
  border: none;
  outline: none;
  padding: 1rem;
  resize: none;
  background: transparent;
  font-family: var(--font-body);
}

.content-textarea::placeholder {
  color: var(--gray-400);
}

@media (max-width: 1024px) {
  .write-container {
    flex-direction: column;
  }
  
  .write-sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 4px solid var(--primary-blue);
  }
}
</style>
