<template>
  <section class="cv-section">
    <!-- Заголовок / описание -->
    <!-- <h2 class="cv-section__title">{{ $t("cv.designer.title") }}</h2> -->
    <DownloadResumeButton
      :buttonTitle="$t('cv.designer.downloadResumeButtonTitle')"
      :resumeLink="designerData.resumeLink"
    />

    <p class="cv-section__description">
      {{ $t("cv.designer.description") }}
    </p>

    <!-- Навыки -->
    <div class="cv-section__skills">
      <h3>{{ $t("cv.designer.skills.title") }}</h3>

      <!-- Инструменты и Принципы дизайна в одном списке -->
      <div class="cv-section__skills-category">
        <ul>
          <!-- Инструменты -->
          <li
            v-for="(toolsCategory, category) in designerData.skills.tools"
            :key="category"
            class="cv-section__skill-group"
          >
            <strong>{{ $t(`cv.designer.skills.tools.${category}.title`) }}</strong>
            <ul>
              <li v-for="tool in toolsCategory.tools" :key="tool">
                {{ tool }}
              </li>
            </ul>
          </li>
          
          <!-- Принципы дизайна -->
          <li class="cv-section__skill-group">
            <strong>{{ $t("cv.skillsLabels.designPrinciples") }}</strong>
            <ul>
              <li
                v-for="principle in designerData.skills.designPrinciples"
                :key="principle"
              >
                {{ principle }}
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>

    <!-- Опыт работы -->
    <div class="cv-section__experience">
      <h3>{{ designerData.experienceTitle }}</h3>
      <div
        class="cv-section__job"
        v-for="(job, index) in designerData.experience"
        :key="index"
      >
        <h4>
          {{ job.role }}
          <template v-if="job.company"> {{ job.company }}</template>
        </h4>
        <span class="cv-section__job-years">{{ job.years }}</span>
        <p class="cv-section__job-description">
          {{ job.description }}
        </p>
      </div>
    </div>

    <!-- Секция образования -->
    <!-- <div
      v-if="designerData.education && designerData.education.length"
      class="cv-education"
    >
      <h3>{{ designerData.educationTitle }}</h3>
      <div
        class="cv-education__item"
        v-for="(edu, index) in designerData.education"
        :key="index"
      >
        <h4>{{ edu.institution }}</h4>
        <span class="cv-education__degree">{{ edu.degree }}</span>
        <span class="cv-education__years">{{ edu.years }}</span>
        <p class="cv-education__description">{{ edu.description }}</p>
      </div>
    </div> -->

    <!-- Портфолио -->
    <div class="cv-section__portfolio">
      <h3 class="cv-section__portfolio-title">
        {{ $t("cv.designerPortfolioTitle") || "My Design Works" }}
      </h3>

      <!-- ==== Категория 1: Моушн и 3D-дизайн ==== -->
      <div class="cv-section__portfolio-category">
        <h4>{{ $t("cv.designerPortfolioMotionTitle") }}</h4>
        <div class="cv-section__grid">
          <PortfolioItem
            v-for="(item, idx) in motionMedia"
            :key="idx"
            :item="item"
            @click="openFullscreen"
          />
        </div>
      </div>

      <!-- ==== Категория 2: UX/UI дизайн ==== -->
      <div class="cv-section__portfolio-category">
        <h4>{{ $t("cv.designerPortfolioUxuiTitle") }}</h4>
        <div class="cv-section__grid">
          <PortfolioItem
            v-for="(item, idx) in designerMedia"
            :key="idx"
            :item="item"
            @click="openFullscreen"
          />
        </div>
      </div>
    </div>

    <!-- Фуллскрин оверлей -->
    <FullscreenOverlay
      v-if="fullscreenItem"
      :item="fullscreenItem"
      @close="closeFullscreen"
    />
  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";
import FullscreenOverlay from "@/components/cv/FullscreenOverlay.vue";
import DownloadResumeButton from "@/components/cv/DownloadResumeButton.vue";
import PortfolioItem from "@/components/cv/PortfolioItem.vue";
import cvRu from "@/locales/cv.ru.json";
import cvEn from "@/locales/cv.en.json";
import { useCvAssets } from "@/composables/useCvAssets";

// Локализация
const { locale } = useI18n();
const { getDesignerAssetUrl, getDesignerPlaceholderUrl } = useCvAssets();

// Получаем данные из локалей
const designerData = computed(() => {
  const messages = locale.value === "en" ? cvEn.cv.designer : cvRu.cv.designer;
  return {
    skills: messages.skills,
    experienceTitle: messages.experienceTitle,
    experience: messages.experience,
    educationTitle: messages.educationTitle,
    education: messages.education,
    resumeLink: ""
  };
});

// Основные проекты (например, Motion & 3D Design)
const motionMedia = [
  {
    type: "youtube",
    src: "https://www.youtube.com/embed/UydIPVDlZIY",
    alt: "Motion Design Demo",
    caption:
      "Educational video about the history of Sumer with animation and motion design.",
    link: "https://www.youtube.com/watch?v=UydIPVDlZIY",
    placeholderSrc: "https://img.youtube.com/vi/UydIPVDlZIY/hqdefault.jpg", // Placeholder изображение
  },
];

// UX/UI дизайн проекты
const designerMedia = [
  {
    type: "gif",
    src: getDesignerAssetUrl('arsPoetica'),
    alt: "Animated wireframe",
    caption:
      "An interactive poem by Thor Ulven with visual effects and animation.",
    link: "https://ars-poetica.vercel.app/",
    placeholderSrc: getDesignerPlaceholderUrl('arsPoetica'),
  },
];

// Модель фуллскрина
const fullscreenItem = ref(null);
function openFullscreen(item) {
  fullscreenItem.value = item;
}
function closeFullscreen() {
  fullscreenItem.value = null;
}
</script>
