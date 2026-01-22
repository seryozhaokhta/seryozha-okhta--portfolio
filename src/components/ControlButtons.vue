<template>
  <div class="controls">
    <!-- Кнопки для смены формы -->
    <div class="controls__group">
      <button
        v-for="(label, shape) in shapeButtons"
        :key="shape"
        @click="setShape(shape)"
        class="controls__button"
        :class="{ 'controls__button--active': props.currentShape === shape }"
      >
        {{ label }}
      </button>
    </div>

    <!-- Кнопки для смены категории -->
    <div class="controls__group">
      <button
        v-for="(label, category) in categoryButtons"
        :key="category"
        @click="setCategory(category)"
        class="controls__button"
        :class="{ 'controls__button--active': props.currentCategory === category }"
      >
        {{ label }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { SHAPES, CATEGORIES } from "@/constants/shapes";

const props = defineProps({
  currentShape: {
    type: String,
    default: SHAPES.RANDOM,
  },
  currentCategory: {
    type: String,
    default: CATEGORIES.ALL,
  },
});

const emit = defineEmits(["update-shape", "update-category"]);
const { t } = useI18n();

// Вычисляемые свойства для кнопок
const shapeButtons = computed(() => {
  return {
    [SHAPES.SPHERE]: t("controls.shapes.sphere"),
    [SHAPES.RANDOM]: t("controls.shapes.random"),
    [SHAPES.LINE]: t("controls.shapes.line"),
    [SHAPES.GRID]: t("controls.shapes.grid"),
  };
});

const categoryButtons = computed(() => {
  return {
    [CATEGORIES.ALL]: t("controls.categories.all"),
    [CATEGORIES.POSTERS]: t("controls.categories.posters"),
  };
});

// Функция для смены формы
const setShape = (shape) => {
  emit("update-shape", shape);
};

// Функция для смены категории
const setCategory = (category) => {
  emit("update-category", category);
};
</script>
