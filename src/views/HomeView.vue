<template>
  <div class="home-view">
    <HeaderComponent />
    <BannerComponent />
    
    <div class="main-content">
      <PromptSection />
      <ProjectsSection />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import HeaderComponent from '../components/HeaderComponent.vue'
import BannerComponent from '../components/BannerComponent.vue'
import PromptSection from '../components/PromptSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import { useUserStore } from '../stores'

const userStore = useUserStore()

import { usePromptStore } from '../stores'

onMounted(() => {
  userStore.loadUser()
  
  const promptStore = usePromptStore()
  promptStore.fetchPrompts()
  
  const projectStore = useProjectStore()
  projectStore.fetchProjects()
})
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--off-white);
}

.main-content {
  display: flex;
  flex: 1;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  border-left: 4px solid var(--primary-blue);
  border-right: 4px solid var(--primary-blue);
  background: var(--white);
}

@media (max-width: 1200px) {
  .main-content {
    flex-direction: column;
  }
}
</style>
