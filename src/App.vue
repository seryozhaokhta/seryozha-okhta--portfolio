<template>
  <div class="app">
    <AppHeader />
    <AppPreloader v-if="showPreloaderOnly" :progress="0.6" />
    <template v-else>
      <ControlButtons
        @update-shape="changeShape"
        @update-category="setCategory"
        :current-shape="currentShape"
        :current-category="currentCategory"
      />
      <ParticleScene :shape="currentShape" :artworks="artworks" />
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import AppHeader from "./components/AppHeader.vue";
import ControlButtons from "./components/ControlButtons.vue";
import ParticleScene from "./components/ParticleScene.vue";
import AppPreloader from "./components/AppPreloader.vue";
import { usePortfolio } from "@/composables/usePortfolio";
import { SHAPES } from "@/constants/shapes";

// Используем portfolio composable
const { artworks, setCategory, currentCategory } = usePortfolio();

// Reactive состояние для формы
const currentShape = ref(SHAPES.RANDOM);
const showPreloaderOnly = ref(false);

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  showPreloaderOnly.value = params.get("preloader") === "1";
});

// Методы
const changeShape = (shape) => {
  currentShape.value = shape;
};
</script>
