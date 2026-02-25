<template>
  <header class="site-header">
    <div class="header-content">
      <router-link to="/" class="logo-container">
        <div class="logo-icon">A</div>
        <h1 class="logo-text">ksaris</h1>
      </router-link>
      
      <div class="user-account" @click="goToProfile">
        <div class="user-info">
          <span class="user-name">{{ userName }}</span>
        </div>
        <div class="user-avatar">
          <img v-if="userAvatar" :src="userAvatar" :alt="userName" />
          <div v-else class="avatar-placeholder">{{ userInitial }}</div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores'

const router = useRouter()
const userStore = useUserStore()

const userName = computed(() => userStore.user?.name || 'Pengguna')
const userAvatar = computed(() => userStore.user?.avatar || null)
const userInitial = computed(() => userName.value.charAt(0).toUpperCase())

const goToProfile = () => {
  router.push('/profile')
}
</script>

<style scoped>
.site-header {
  background: var(--primary-orange);
  border-bottom: 4px solid var(--primary-blue);
  padding: 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: var(--shadow-md);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.75rem 1.5rem;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: transform var(--transition-base);
  border: 3px solid var(--primary-blue);
  padding: 0.5rem 1.25rem;
  background: var(--primary-orange);
}

.logo-container:hover {
  transform: translateY(-2px);
}

.logo-icon {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--white);
  line-height: 1;
  position: relative;
}

.logo-icon::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--black);
}

.logo-text {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 400;
  color: var(--white);
  line-height: 1;
  margin: 0;
}

.user-account {
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-full);
  transition: all var(--transition-base);
  background: var(--primary-cyan);
  border: 3px solid var(--primary-blue);
}

.user-account:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.user-name {
  font-weight: 600;
  color: var(--white);
  font-size: 1rem;
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  overflow: hidden;
  border: 3px solid var(--white);
  background: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gray-800);
  color: var(--white);
  font-weight: 700;
  font-size: 1.25rem;
}

@media (max-width: 768px) {
  .logo-icon,
  .logo-text {
    font-size: 1.75rem;
  }
  
  .user-name {
    display: none;
  }
  
  .user-avatar {
    width: 40px;
    height: 40px;
  }
}
</style>
