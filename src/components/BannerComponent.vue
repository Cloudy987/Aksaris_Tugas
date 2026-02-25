<template>
  <section class="banner-section">
    <div class="banner-container">
      <button class="banner-nav nav-left" @click="prevSlide" aria-label="Previous slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      
      <div class="banner-slider">
        <div 
          v-for="(banner, index) in banners" 
          :key="index"
          class="banner-slide"
          :class="{ active: index === currentSlide }"
        >
          <div class="banner-image-wrapper">
            <img :src="banner.image" :alt="banner.title" class="banner-image" />
            <div class="banner-gradient"></div>
          </div>
          <div class="banner-content">
            <h2 class="banner-title">{{ banner.title }}</h2>
            <p class="banner-description">{{ banner.description }}</p>
          </div>
        </div>
      </div>
      
      <button class="banner-nav nav-right" @click="nextSlide" aria-label="Next slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
      
      <div class="banner-indicators">
        <button
          v-for="(_, index) in banners"
          :key="index"
          class="indicator"
          :class="{ active: index === currentSlide }"
          @click="goToSlide(index)"
          :aria-label="`Go to slide ${index + 1}`"
        ></button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentSlide = ref(0)
let autoplayInterval = null

const banners = [
  {
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=500&fit=crop',
    title: 'Jelajahi Dunia Menulis',
    description: 'Temukan inspirasi baru setiap hari dengan prompt kreatif kami'
  },
  {
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=500&fit=crop',
    title: 'Ceritakan Kisahmu',
    description: 'Bagikan pengalaman dan perspektif unikmu dengan komunitas'
  },
  {
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&h=500&fit=crop',
    title: 'Kembangkan Kemampuan',
    description: 'Latih skill menulis dengan tantangan yang beragam'
  },
  {
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&h=500&fit=crop',
    title: 'Komunitas Penulis',
    description: 'Bergabung dengan ribuan penulis Indonesia lainnya'
  }
]

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % banners.length
}

const prevSlide = () => {
  currentSlide.value = currentSlide.value === 0 ? banners.length - 1 : currentSlide.value - 1
}

const goToSlide = (index) => {
  currentSlide.value = index
}

const startAutoplay = () => {
  autoplayInterval = setInterval(() => {
    nextSlide()
  }, 5000)
}

const stopAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
  }
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})
</script>

<style scoped>
.banner-section {
  background: var(--accent-yellow);
  border-bottom: 4px solid var(--primary-blue);
  padding: 0;
}

.banner-container {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  height: 500px;
  overflow: hidden;
}

.banner-slider {
  width: 100%;
  height: 100%;
  position: relative;
}

.banner-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.6s ease;
  pointer-events: none;
}

.banner-slide.active {
  opacity: 1;
  pointer-events: auto;
}

.banner-image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.banner-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.banner-gradient {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.85), transparent);
  pointer-events: none;
}

.banner-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 3rem 2rem;
  color: var(--white);
  z-index: 2;
}

.banner-title {
  font-size: 3rem;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.banner-description {
  font-size: 1.25rem;
  max-width: 600px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.banner-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: var(--white);
  border: 3px solid var(--primary-blue);
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gray-900);
  z-index: 10;
  transition: all var(--transition-base);
}

.banner-nav:hover {
  background: var(--primary-cyan);
  color: var(--white);
  transform: translateY(-50%) scale(1.1);
}

.nav-left {
  left: 1rem;
}

.nav-right {
  right: 1rem;
}

.banner-indicators {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.75rem;
  z-index: 10;
}

.indicator {
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.5);
  border: 2px solid var(--white);
  transition: all var(--transition-base);
}

.indicator.active {
  background: var(--white);
  transform: scale(1.3);
}

.indicator:hover {
  background: var(--white);
}

@media (max-width: 768px) {
  .banner-container {
    height: 350px;
  }
  
  .banner-title {
    font-size: 2rem;
  }
  
  .banner-description {
    font-size: 1rem;
  }
  
  .banner-content {
    padding: 2rem 1.5rem;
  }
  
  .banner-nav {
    width: 40px;
    height: 40px;
  }
}
</style>
