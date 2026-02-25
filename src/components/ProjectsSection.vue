<template>
  <section class="projects-section">
    <div class="projects-header">
      <h2 class="projects-title">Your latest project</h2>
      <button class="btn-add-project" @click="createNewProject" title="Buat proyek baru">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
    
    <div class="projects-content">
      <div v-if="projects.length === 0" class="no-projects">
        <p>Belum ada draft. Mulai menulis sekarang!</p>
        <button class="btn btn-primary" @click="goToWrite">Mulai Menulis</button>
      </div>
      
      <div v-else class="projects-list">
        <div 
          v-for="project in sortedProjects" 
          :key="project.id"
          class="project-card"
          @click="continueProject(project)"
        >
          <h3 class="project-title">{{ project.title || 'Judul projek' }}</h3>
          <p class="project-description">{{ truncateText(project.content) || 'Deskripsi projek....' }}</p>
          <div class="project-footer">
            <span class="project-date">{{ formatDate(project.updatedAt) }}</span>
            <span class="project-words">{{ countWords(project.content) }} huruf</span>
            <button 
              class="btn-continue"
              @click.stop="continueProject(project)"
            >
              lanjutkan
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../stores'

const router = useRouter()
const projectStore = useProjectStore()

onMounted(() => {
  projectStore.loadFromLocalStorage()
})

const projects = computed(() => projectStore.projects)

const sortedProjects = computed(() => {
  return [...projects.value]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 3) // Show only latest 3 projects
})

const formatDate = (date) => {
  const options = { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }
  return new Date(date).toLocaleDateString('id-ID', options)
}

const countWords = (text) => {
  if (!text) return 0
  return text.length
}

const truncateText = (text) => {
  if (!text) return ''
  return text.length > 100 ? text.substring(0, 100) + '...' : text
}

const createNewProject = () => {
  const newProject = {
    id: Date.now(),
    title: '',
    content: '',
    category: 'Fiksi',
    createdAt: new Date(),
    updatedAt: new Date()
  }
  projectStore.addProject(newProject)
  router.push({ name: 'write' })
}

const continueProject = (project) => {
  router.push({ 
    name: 'write',
    query: { projectId: project.id }
  })
}

const goToWrite = () => {
  router.push({ name: 'write' })
}
</script>

<style scoped>
.projects-section {
  width: 450px;
  display: flex;
  flex-direction: column;
  background: var(--white);
  border-left: 4px solid var(--primary-blue);
}

.projects-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 4px solid var(--primary-blue);
  background: var(--white);
}

.projects-title {
  font-size: 1.5rem;
  margin: 0;
  color: var(--gray-900);
}

.btn-add-project {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background: var(--white);
  border: 3px solid var(--gray-900);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-base);
  cursor: pointer;
}

.btn-add-project:hover {
  background: var(--gray-900);
  color: var(--white);
  transform: rotate(90deg);
}

.projects-content {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

.no-projects {
  text-align: center;
  padding: 3rem 1rem;
}

.no-projects p {
  color: var(--gray-600);
  margin-bottom: 1.5rem;
}

.projects-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.project-card {
  border: 3px solid var(--accent-purple);
  padding: 1.25rem;
  background: var(--white);
  cursor: pointer;
  transition: all var(--transition-base);
}

.project-card:hover {
  transform: translateX(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--primary-orange);
}

.project-title {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: var(--gray-900);
}

.project-description {
  font-size: 0.875rem;
  color: var(--gray-600);
  line-height: 1.6;
  margin-bottom: 1rem;
  min-height: 40px;
}

.project-footer {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.75rem;
  color: var(--gray-500);
  padding-top: 0.75rem;
  border-top: 2px solid var(--gray-200);
  flex-wrap: wrap;
}

.project-date {
  flex: 1;
}

.project-words {
  font-weight: 600;
  color: var(--gray-700);
}

.btn-continue {
  padding: 0.5rem 1rem;
  background: var(--accent-purple);
  color: var(--white);
  font-weight: 600;
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  transition: all var(--transition-base);
  border: 2px solid var(--accent-purple);
}

.btn-continue:hover {
  background: var(--primary-orange);
  border-color: var(--primary-orange);
  transform: translateY(-2px);
}

@media (max-width: 1200px) {
  .projects-section {
    width: 100%;
    border-left: none;
    border-top: 4px solid var(--primary-blue);
  }
}
</style>
