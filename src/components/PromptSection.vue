<template>
  <section class="prompt-section">
    <div class="prompt-header">
      <div class="category-tabs">
        <button
          v-for="category in categories"
          :key="category"
          class="tab-button"
          :class="{ active: selectedCategory === category }"
          @click="selectCategory(category)"
        >
          {{ category }}
        </button>
      </div>
      
      <div class="search-container">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search bar"
          class="search-input"
        />
        <svg class="search-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>
    </div>
    
    <div class="prompt-content">
      <div v-if="filteredPrompts.length === 0" class="no-prompts">
        <p>Tidak ada prompt yang tersedia saat ini</p>
      </div>
      
      <div v-else class="prompt-card" v-for="prompt in filteredPrompts" :key="prompt.id">
        <h3 class="prompt-title">Prompt</h3>
        <p class="prompt-text">{{ prompt.text }}</p>
        <div class="prompt-footer">
          <span class="prompt-date">{{ formatDate(prompt.date) }}</span>
          <button class="btn-submit" @click="startWriting(prompt)">kirim</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePromptStore } from '../stores'

const router = useRouter()
const promptStore = usePromptStore()

const categories = ['Fiksi', 'Nonfiksi', 'Prosa']
const selectedCategory = ref('Fiksi')
const searchQuery = ref('')

// Mock data - dalam production ini akan dari Neon database
const mockPrompts = [
  {
    id: 1,
    category: 'Fiksi',
    text: 'Tulis cerita tentang bintang yang mengkhianati manusia',
    date: new Date('2024-07-22T09:20:00')
  },
  {
    id: 2,
    category: 'Fiksi',
    text: 'Ceritakan tentang seorang pelukis yang lukisannya menjadi kenyataan',
    date: new Date('2024-07-21T14:30:00')
  },
  {
    id: 3,
    category: 'Nonfiksi',
    text: 'Jelaskan pengalaman pribadi yang mengubah perspektifmu tentang kehidupan',
    date: new Date('2024-07-20T10:15:00')
  },
  {
    id: 4,
    category: 'Prosa',
    text: 'Tuliskan refleksi tentang hujan pertama di musim ini',
    date: new Date('2024-07-19T16:45:00')
  },
  {
    id: 5,
    category: 'Fiksi',
    text: 'Bayangkan dunia di mana waktu berjalan mundur setiap hari Minggu',
    date: new Date('2024-07-18T11:20:00')
  }
]

onMounted(() => {
  promptStore.setPrompts(mockPrompts)
})

const filteredPrompts = computed(() => {
  let prompts = mockPrompts.filter(p => p.category === selectedCategory.value)
  
  if (searchQuery.value) {
    prompts = prompts.filter(p => 
      p.text.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }
  
  return prompts.slice(0, 1) // Show only the latest prompt
})

const selectCategory = (category) => {
  selectedCategory.value = category
  promptStore.setCategory(category)
}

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

const startWriting = (prompt) => {
  promptStore.setCurrentPrompt(prompt)
  router.push({ name: 'write-prompt', params: { promptId: prompt.id } })
}
</script>

<style scoped>
.prompt-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  border-right: 4px solid var(--primary-blue);
}

.prompt-header {
  display: flex;
  border-bottom: 4px solid var(--primary-blue);
  background: var(--white);
}

.category-tabs {
  display: flex;
  flex: 1;
}

.tab-button {
  flex: 1;
  padding: 1rem 1.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  background: var(--white);
  color: var(--gray-700);
  border: none;
  border-right: 4px solid var(--primary-blue);
  transition: all var(--transition-base);
  cursor: pointer;
}

.tab-button:hover {
  background: var(--gray-100);
}

.tab-button.active {
  background: var(--primary-orange);
  color: var(--white);
}

.search-container {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 300px;
  border-left: 4px solid var(--primary-blue);
}

.search-input {
  width: 100%;
  padding: 1rem 3rem 1rem 1.5rem;
  font-size: 1rem;
  border: none;
  background: var(--white);
  outline: none;
}

.search-input::placeholder {
  color: var(--gray-400);
}

.search-icon {
  position: absolute;
  right: 1rem;
  color: var(--gray-400);
  pointer-events: none;
}

.prompt-content {
  padding: 2rem;
  background: var(--white);
  flex: 1;
}

.no-prompts {
  text-align: center;
  padding: 3rem;
  color: var(--gray-500);
}

.prompt-card {
  border: 4px solid var(--primary-orange);
  padding: 1.5rem;
  background: var(--white);
}

.prompt-title {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--gray-900);
}

.prompt-text {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--gray-800);
  margin-bottom: 1.5rem;
  min-height: 100px;
}

.prompt-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 3px solid var(--gray-200);
}

.prompt-date {
  font-size: 0.875rem;
  color: var(--gray-600);
}

.btn-submit {
  padding: 0.75rem 2rem;
  background: var(--gray-900);
  color: var(--white);
  font-weight: 600;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
  border: 3px solid var(--gray-900);
}

.btn-submit:hover {
  background: var(--primary-orange);
  border-color: var(--primary-orange);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

@media (max-width: 768px) {
  .prompt-header {
    flex-direction: column;
  }
  
  .search-container {
    min-width: auto;
    border-left: none;
    border-top: 4px solid var(--primary-blue);
  }
  
  .tab-button {
    font-size: 0.875rem;
    padding: 0.75rem;
  }
}
</style>
