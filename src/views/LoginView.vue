<template>
  <div class="login-view">
    <div class="login-container">
      <div class="login-header">
        <div class="logo-large">
          <span class="logo-letter">A</span><span class="logo-text">ksaris</span>
        </div>
        <p class="tagline">Platform Menulis Kreatif Indonesia</p>
      </div>
      
      <div class="login-card">
        <h2>Selamat Datang!</h2>
        <p class="subtitle">Masuk untuk melanjutkan perjalanan menulismu</p>
        
        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="nama@email.com"
              required
            />
          </div>
          
          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              required
            />
          </div>
          
          <button type="submit" class="btn btn-primary btn-full">
            Masuk
          </button>
        </form>
        
        <div class="divider">
          <span>atau</span>
        </div>
        
        <button @click="handleDemoLogin" class="btn btn-secondary btn-full">
          Demo Login
        </button>
        
        <p class="signup-text">
          Belum punya akun? <a href="#" @click.prevent="handleSignup">Daftar di sini</a>
        </p>
      </div>
      
      <div class="features">
        <div class="feature-item">
          <div class="feature-icon">✍️</div>
          <h3>Prompt Harian</h3>
          <p>Tantangan menulis baru setiap hari</p>
        </div>
        <div class="feature-item">
          <div class="feature-icon">📚</div>
          <h3>Simpan Draft</h3>
          <p>Kelola semua tulisanmu dalam satu tempat</p>
        </div>
        <div class="feature-item">
          <div class="feature-icon">🌟</div>
          <h3>Komunitas</h3>
          <p>Bergabung dengan penulis lainnya</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores'

const router = useRouter()
const userStore = useUserStore()

const email = ref('')
const password = ref('')

const handleLogin = () => {
  // Dalam production, ini akan melakukan validasi ke backend/Neon database
  if (email.value && password.value) {
    const userData = {
      id: Date.now(),
      name: email.value.split('@')[0],
      email: email.value,
      avatar: null,
      bio: 'Penulis yang sedang mencari inspirasi di setiap kata.'
    }
    
    userStore.setUser(userData)
    router.push('/')
  }
}

const handleDemoLogin = () => {
  const demoUser = {
    id: 1,
    name: 'Demo User',
    email: 'demo@aksaris.com',
    avatar: null,
    bio: 'Penulis yang sedang menjelajahi platform Aksaris.'
  }
  
  userStore.setUser(demoUser)
  router.push('/')
}

const handleSignup = () => {
  alert('Fitur pendaftaran akan segera hadir!')
}
</script>

<style scoped>
.login-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary-orange) 0%, var(--primary-cyan) 100%);
  padding: 2rem;
  position: relative;
  overflow: hidden;
}

.login-view::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: 
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 50px,
      rgba(255, 255, 255, 0.03) 50px,
      rgba(255, 255, 255, 0.03) 100px
    );
  animation: slide 20s linear infinite;
}

@keyframes slide {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(50px, 50px);
  }
}

.login-container {
  max-width: 500px;
  width: 100%;
  position: relative;
  z-index: 1;
  animation: fadeIn 0.6s ease;
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
  color: var(--white);
}

.logo-large {
  font-family: var(--font-display);
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  text-shadow: 3px 3px 0 rgba(0, 0, 0, 0.2);
}

.logo-letter {
  display: inline-block;
  position: relative;
}

.logo-letter::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: var(--black);
}

.tagline {
  font-size: 1.125rem;
  opacity: 0.95;
  font-weight: 500;
}

.login-card {
  background: var(--white);
  border: 4px solid var(--primary-blue);
  padding: 3rem;
  box-shadow: var(--shadow-xl);
  animation: slideInLeft 0.6s ease;
}

.login-card h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: var(--gray-900);
}

.subtitle {
  color: var(--gray-600);
  margin-bottom: 2rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 600;
  color: var(--gray-700);
  font-size: 0.875rem;
}

.form-group input {
  padding: 0.875rem 1rem;
  border: 3px solid var(--gray-300);
  border-radius: var(--radius-md);
  font-size: 1rem;
  transition: all var(--transition-base);
}

.form-group input:focus {
  outline: none;
  border-color: var(--primary-orange);
  box-shadow: 0 0 0 3px rgba(232, 93, 48, 0.1);
}

.btn-full {
  width: 100%;
  justify-content: center;
}

.divider {
  text-align: center;
  margin: 1.5rem 0;
  position: relative;
}

.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 40%;
  height: 2px;
  background: var(--gray-300);
}

.divider::before {
  left: 0;
}

.divider::after {
  right: 0;
}

.divider span {
  background: var(--white);
  padding: 0 1rem;
  color: var(--gray-500);
  font-size: 0.875rem;
  position: relative;
}

.signup-text {
  text-align: center;
  margin-top: 2rem;
  color: var(--gray-600);
  font-size: 0.875rem;
}

.signup-text a {
  color: var(--primary-orange);
  font-weight: 600;
  text-decoration: underline;
}

.signup-text a:hover {
  color: var(--primary-cyan);
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 3rem;
}

.feature-item {
  text-align: center;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.95);
  border: 3px solid var(--primary-blue);
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.feature-item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
}

.feature-item h3 {
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
  color: var(--gray-900);
}

.feature-item p {
  font-size: 0.875rem;
  color: var(--gray-600);
}

@media (max-width: 768px) {
  .login-card {
    padding: 2rem;
  }
  
  .logo-large {
    font-size: 3rem;
  }
  
  .features {
    grid-template-columns: 1fr;
  }
}
</style>
