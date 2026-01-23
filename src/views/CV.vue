<template>
  <div id="cv-page" class="cv-page">
    <div class="cv-page__header">
      <CVToggleButtons v-model:activeCV="activeCV" />
    </div>

    <img class="cv-page__face-image" v-lazy="myFaceSrc" alt="Photo" />

    <div class="cv-page__content">
      <Suspense>
        <template #default>
          <component :is="currentSectionComponent" />
        </template>
        <template #fallback>
          <div class="cv-page__loading">{{ t('cv.loading') }}</div>
        </template>
      </Suspense>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, defineAsyncComponent } from "vue";
import { useI18n } from "vue-i18n";
import CVToggleButtons from "@/components/cv/CVToggleButtons.vue";
import { useCvAssets } from "@/composables/useCvAssets";

// Динамический импорт компонентов с ленивой загрузкой
const DesignerCvSection = defineAsyncComponent(() =>
  import("@/components/cv/DesignerCvSection.vue")
);
const DeveloperCvSection = defineAsyncComponent(() =>
  import("@/components/cv/DeveloperCvSection.vue")
);

const { t } = useI18n();
const { profilePhotoUrl } = useCvAssets();

// Переключение "designer"/"developer"
const activeCV = ref(localStorage.getItem("activeCV") || "developer");
watch(activeCV, (newVal) => {
  localStorage.setItem("activeCV", newVal);
});

const currentSectionComponent = computed(() => {
  return activeCV.value === "designer" ? DesignerCvSection : DeveloperCvSection;
});

// Фото из Cloudinary
const myFaceSrc = profilePhotoUrl;
</script>

