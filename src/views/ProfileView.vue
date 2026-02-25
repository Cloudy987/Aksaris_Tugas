<template>
  <div class="profile-view">
    <HeaderComponent />
    
    <div class="profile-container">
      <div class="profile-header">
        <div class="profile-avatar-large">
          <img v-if="user?.avatar" :src="user.avatar" :alt="user.name" />
          <div v-else class="avatar-placeholder-large">{{ userInitial }}</div>
        </div>
        
        <div class="profile-info">
          <h1 class="profile-name">{{ user?.name || 'Nama Pengguna' }}</h1>
          <p class="profile-email">{{ user?.email || 'email@example.com' }}</p>
          <p class="profile-bio">{{ user?.bio || 'Penulis yang sedang mencari inspirasi di setiap kata.' }}</p>
          
          <div class="profile-stats">
            <div class="stat-box">
              <span class="stat-number">{{ publishedCount }}</span>
              <span class="stat-label">Tulisan</span>
            </div>
            <div class="stat-box">
              <span class="stat-number">{{ draftCount }}</span>
              <span class="stat-label">Draft</span>
            </div>
            <div class="stat-box">
              <span class="stat-number">{{ totalWords }}</span>
              <span class="stat-label">Total Kata</span>
            </div>
          </div>
          
          <button class="btn btn-primary" @click="editProfile">Edit Profil</button>
        </div>
      </div>
      
      <div class="profile-content">
        <div class="tabs">
          <button 
            class="tab-btn"
            :class="{ active: activeTab === 'published' }"
            @click="activeTab = 'published'"
          >
            Tulisan Terpublikasi
          </button>
          <button 
            class="tab-btn"
            :class="{ active: activeTab === 'drafts' }"
            @click="activeTab = 'drafts'"
          >
            Draft
          </button>
        </div>
        
        <div class="tab-content">
          <div v-if="activeTab === 'published'" class="writings-grid">
            <div v-if="publishedWritings.length === 0" class="empty-state">
              <p>Belum ada tulisan yang dipublikasikan</p>
              <button class="btn btn-primary" @click="goToWrite">Mulai Menulis</button>
            </div>
            <div v-else class="writing-card" v-for="writing in publishedWritings" :key="writing.id">
              <h3>{{ writing.title }}</h3>
              <p class="excerpt">{{ truncateText(writing.content) }}</p>
              <div class="card-footer">
                <span class="category-badge">{{ writing.category }}</span>
                <span class="date">{{ formatDate(writing.publishedAt) }}</span>
              </div>
            </div>
          </div>
          
          <div v-if="activeTab === 'drafts'" class="writings-grid">
            <div v-if="userDrafts.length === 0" class="empty-state">
              <p>Belum ada draft</p>
            </div>
            <div v-else class="writing-card" v-for="draft in userDrafts" :key="draft.id">
              <h3>{{ draft.title || 'Tanpa Judul' }}</h3>
              <p class="excerpt">{{ truncateText(draft.content) }}</p>
              <div class="card-footer">
                <span class="category-badge">{{ draft.category }}</span>
                <span class="date">{{ formatDate(draft.updatedAt) }}</span>
                <button class="btn-edit" @click="editDraft(draft)">Lanjutkan</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="profile-actions">
        <button class="btn-logout" @click="handleLogout">Logout</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import HeaderComponent from '../components/HeaderComponent.vue'
import { useUserStore, useProjectStore } from '../stores'

const router = useRouter()
const userStore = useUserStore()
const projectStore = useProjectStore()

const activeTab = ref('published')
const user = computed(() => userStore.user)
const userInitial = computed(() => user.value?.name?.charAt(0).toUpperCase() || 'U')

// Mock published writings - dalam production dari database
const publishedWritings = ref([])

const userDrafts = computed(() => projectStore.projects)

const publishedCount = computed(() => publishedWritings.value.length)
const draftCount = computed(() => userDrafts.value.length)
const totalWords = computed(() => {
  const allContent = [...publishedWritings.value, ...userDrafts.value]
  return allContent.reduce((total, item) => {
    const words = item.content?.trim().split(/\s+/).filter(w => w.length > 0).length || 0
    return total + words
  }, 0)
})

const formatDate = (date) => {
  const options = { day: 'numeric', month: 'long', year: 'numeric' }
  return new Date(date).toLocaleDateString('id-ID', options)
}

const truncateText = (text) => {
  if (!text) return ''
  return text.length > 150 ? text.substring(0, 150) + '...' : text
}

const editProfile = () => {
  alert('Fitur edit profil akan segera hadir!')
}

const goToWrite = () => {
  router.push('/write')
}

const editDraft = (draft) => {
  router.push({ name: 'write', query: { projectId: draft.id } })
}

const handleLogout = () => {
  if (confirm('Apakah Anda yakin ingin logout?')) {
    userStore.logout()
    router.push('/login')
  }
}

onMounted(() => {
  projectStore.loadFromLocalStorage()
})
</script>

<style scoped>
.profile-view {
  min-height: 100vh;
  background: var(--off-white);
}

.profile-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.profile-header {
  background: var(--white);
  border: 4px solid var(--primary-blue);
  padding: 3rem;
  display: flex;
  gap: 3rem;
  margin-bottom: 2rem;
}

.profile-avatar-large {
  width: 200px;
  height: 200px;
  border-radius: var(--radius-full);
  overflow: hidden;
  border: 5px solid var(--primary-orange);
  flex-shrink: 0;
}

.profile-avatar-large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder-large {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-cyan);
  color: var(--white);
  font-size: 4rem;
  font-weight: 700;
}

.profile-info {
  flex: 1;
}

.profile-name {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: var(--gray-900);
}

.profile-email {
  color: var(--gray-600);
  margin-bottom: 1rem;
}

.profile-bio {
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--gray-700);
  margin-bottom: 2rem;
  max-width: 600px;
}

.profile-stats {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
}

.stat-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem 2rem;
  background: var(--gray-100);
  border-radius: var(--radius-md);
  border: 3px solid var(--primary-blue);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--primary-orange);
  font-family: var(--font-display);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--gray-600);
  text-transform: uppercase;
  font-weight: 600;
}

.profile-content {
  background: var(--white);
  border: 4px solid var(--primary-blue);
}

.tabs {
  display: flex;
  border-bottom: 4px solid var(--primary-blue);
}

.tab-btn {
  flex: 1;
  padding: 1.25rem;
  background: var(--white);
  color: var(--gray-700);
  font-weight: 600;
  font-size: 1.125rem;
  border: none;
  border-right: 4px solid var(--primary-blue);
  transition: all var(--transition-base);
  cursor: pointer;
}

.tab-btn:last-child {
  border-right: none;
}

.tab-btn:hover {
  background: var(--gray-100);
}

.tab-btn.active {
  background: var(--primary-orange);
  color: var(--white);
}

.tab-content {
  padding: 2rem;
  min-height: 400px;
}

.writings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--gray-600);
}

.empty-state p {
  margin-bottom: 1.5rem;
  font-size: 1.125rem;
}

.writing-card {
  border: 3px solid var(--primary-cyan);
  padding: 1.5rem;
  background: var(--white);
  transition: all var(--transition-base);
  cursor: pointer;
}

.writing-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
  border-color: var(--primary-orange);
}

.writing-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--gray-900);
}

.excerpt {
  color: var(--gray-600);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 2px solid var(--gray-200);
  flex-wrap: wrap;
  gap: 0.5rem;
}

.category-badge {
  padding: 0.25rem 0.75rem;
  background: var(--accent-purple);
  color: var(--white);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 600;
}

.date {
  font-size: 0.875rem;
  color: var(--gray-500);
}

.btn-edit {
  padding: 0.5rem 1rem;
  background: var(--primary-orange);
  color: var(--white);
  font-weight: 600;
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  transition: all var(--transition-base);
}

.btn-edit:hover {
  background: var(--primary-cyan);
  transform: translateY(-2px);
}

.profile-actions {
  margin-top: 2rem;
  text-align: center;
}

.btn-logout {
  padding: 0.75rem 2rem;
  background: var(--gray-200);
  color: var(--gray-700);
  font-weight: 600;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.btn-logout:hover {
  background: var(--primary-orange);
  color: var(--white);
}

@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .profile-avatar-large {
    width: 150px;
    height: 150px;
  }
  
  .profile-stats {
    flex-direction: column;
    gap: 1rem;
  }
  
  .writings-grid {
    grid-template-columns: 1fr;
  }
}
</style>
