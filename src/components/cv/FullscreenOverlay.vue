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
