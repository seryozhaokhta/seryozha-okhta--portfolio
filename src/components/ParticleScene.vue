<template>
  <div
    ref="sceneContainer"
    class="scene__canvas"
    v-show="!loadingState.isLoading"
  ></div>
  <AppPreloader
    v-if="loadingState.isLoading"
    :progress="loadingState.progress"
  />
  <div
    v-if="tooltip.visible"
    class="scene__tooltip"
    :style="{ top: tooltip.y + 'px', left: tooltip.x + 'px' }"
  >
    {{ tooltip.content }}
  </div>
</template>

<script setup>
import { useThreeScene } from "@/composables/useThreeScene";
import AppPreloader from "@/components/AppPreloader.vue";

// Принимаем свойства формы и массива произведений
const props = defineProps({
  shape: { type: String, default: "random" },
  artworks: { type: Array, required: true },
});

// Используем Three.js сцену через composable
const { sceneContainer, tooltip, loadingState } = useThreeScene(
  () => props.artworks,
  () => props.shape
);
</script>
