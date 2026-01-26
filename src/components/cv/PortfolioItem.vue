<template>
  <div
    class="portfolio-item"
    @click="$emit('click', item)"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="portfolio-item__actions">
      <a
        v-if="item.link"
        :href="item.link"
        target="_blank"
        rel="noopener"
        class="portfolio-item__action-btn"
        @click.stop
      >
        <!-- Иконка-ссылка -->
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 3L19.99 3C20.54 3 21 3.45 21 4V10C21 10.55 20.54 11 19.99 11C19.44 11 19 10.55 19 10V6.41L12.04 13.37C11.65 13.76 11.02 13.76 10.63 13.37C10.24 12.98 10.24 12.35 10.63 11.96L17.59 5H14C13.45 5 13 4.55 13 4C13 3.45 13.45 3 14 3Z"
          />
          <path
            d="M5 21C4.45 21 4 20.55 4 20V7C4 6.45 4.45 6 5 6C5.55 6 6 6.45 6 7V20H17C17.55 20 18 20.45 18 21C18 21.55 17.55 22 17 22H5Z"
          />
        </svg>
      </a>
      <button
        class="portfolio-item__action-btn"
        @click.stop="$emit('click', item)"
      >
        <!-- Иконка "fullscreen" -->
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 3H10V5H5V10H3V3ZM14 3H21V10H19V5H14V3ZM19 14H21V21H14V19H19V14ZM5 19H10V21H3V14H5V19Z"
          />
        </svg>
      </button>
    </div>

    <!-- Медиа: YouTube -->
    <div
      v-if="item.type === 'youtube'"
      class="portfolio-item__media portfolio-item__media--youtube"
    >
      <!-- Использование v-lazy для изображения -->
      <img
        v-lazy="item.placeholderSrc"
        :alt="item.alt"
        class="portfolio-item__youtube-thumbnail"
      />
      <div class="play-button-overlay">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.6)" />
          <polygon points="10,8 16,12 10,16" fill="white" />
        </svg>
      </div>
    </div>

    <!-- Медиа: image/gif/video -->
    <img
      v-else-if="item.type === 'image'"
      v-lazy="item.src"
      :alt="item.alt"
      class="portfolio-item__media"
    />
    <img
      v-else-if="item.type === 'gif'"
      v-lazy="isHovered ? item.src : item.placeholderSrc"
      :alt="item.alt"
      class="portfolio-item__media"
    />
    <video
      v-else-if="item.type === 'video'"
      class="portfolio-item__media"
      controls
      muted
      playsinline
      preload="metadata"
      @mouseenter="loadVideo($event)"
    >
      <source :src="item.src" type="video/mp4" />
      Your browser does not support the video tag.
    </video>

    <!-- Подпись -->
    <p class="portfolio-item__caption" v-if="item.caption">
      {{ item.caption }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  item: {
    type: Object,
    required: true
  }
})

defineEmits(['click'])

const isHovered = ref(false)

// Функция для ленивой загрузки видео
function loadVideo(event) {
  const video = event.target
  if (!video.dataset.loaded) {
    video.load()
    video.dataset.loaded = true
  }
}
</script>
