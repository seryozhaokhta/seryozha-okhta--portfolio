<!-- src/components/FullscreenOverlay.vue -->
<template>
  <div class="fullscreen-overlay" @click.self="close">
    <!-- Кнопка Закрыть -->
    <button class="fullscreen-overlay__close" @click="close">✕</button>

    <div class="fullscreen-overlay__content">
      <!-- YouTube-видео -->
      <div
        v-if="item.type === 'youtube'"
        class="fullscreen-media fullscreen-media--youtube"
      >
        <iframe
          :src="item.src"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>

      <!-- Изображение/gif/video -->
      <img
        v-else-if="item.type === 'image' || item.type === 'gif'"
        :src="item.src"
        :alt="item.alt"
        class="fullscreen-media"
      />
      <video
        v-else-if="item.type === 'video'"
        class="fullscreen-media"
        controls
        autoplay
        muted
        playsinline
        preload="metadata"
      >
        <source :src="item.src" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["close"]);

const close = () => {
  emit("close");
};
</script>

<style scoped>
.fullscreen-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: var(--z-tooltip);
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(4px);
}

.fullscreen-overlay__close {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-size: 24px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1000;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.fullscreen-overlay__close:hover {
  background: var(--color-button-hover);
  border-color: var(--color-primary);
}

.fullscreen-overlay__content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Медиа для фуллскрин */
.fullscreen-media {
  border: none;
  object-fit: contain;
  object-position: center;
  margin: 0 auto;
  max-width: 90%;
  max-height: 90%;
}

/* Специфические стили для YouTube в фуллскрин */
.fullscreen-media--youtube {
  aspect-ratio: 16 / 9;
  width: 80%;
  height: auto;
}
.fullscreen-media--youtube iframe {
  width: 100%;
  height: 100%;
  border-radius: 4px;
}
</style>
