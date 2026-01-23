<!-- src/components/DesignerCvSection.vue -->

<template>
  <section class="designer-cv-section">
    <!-- Заголовок / описание -->
    <!-- <h2 class="designer-cv-section__title">{{ $t("cv.designer.title") }}</h2> -->
    <DownloadResumeButton
      :buttonTitle="$t('cv.designer.downloadResumeButtonTitle')"
      :resumeLink="designerData.resumeLink"
    />

    <p class="designer-cv-section__description">
      {{ $t("cv.designer.description") }}
    </p>

    <!-- Навыки -->
    <div class="designer-cv-section__skills">
      <h3>{{ $t("cv.designer.skills.title") }}</h3>

      <!-- Инструменты -->
      <div class="designer-cv-section__skills-category">
        <strong>{{ $t("cv.skillsLabels.tools") }}</strong>
        <ul>
          <li
            v-for="(toolsCategory, category) in designerData.skills.tools"
            :key="category"
          >
            <strong
              >{{ $t(`cv.designer.skills.tools.${category}.title`) }}:</strong
            >
            <ul>
              <li v-for="tool in toolsCategory.tools" :key="tool">
                {{ tool }}
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <!-- Принципы дизайна -->
      <div class="designer-cv-section__skills-category">
        <strong>{{ $t("cv.skillsLabels.designPrinciples") }}</strong>
        <ul>
          <li
            v-for="principle in designerData.skills.designPrinciples"
            :key="principle"
          >
            {{ principle }}
          </li>
        </ul>
      </div>
    </div>

    <!-- Опыт работы -->
    <div class="designer-cv-section__experience">
      <h3>{{ designerData.experienceTitle }}</h3>
      <div
        class="designer-cv-section__job"
        v-for="(job, index) in designerData.experience"
        :key="index"
      >
        <h4>
          {{ job.role }}
          <template v-if="job.company"> {{ job.company }}</template>
        </h4>
        <span class="designer-cv-section__job-years">{{ job.years }}</span>
        <p class="designer-cv-section__job-description">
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
    <div class="designer-cv-section__portfolio">
      <h3 class="designer-cv-section__portfolio-title">
        {{ $t("cv.designerPortfolioTitle") || "My Design Works" }}
      </h3>

      <!-- ==== Категория 1: Моушн и 3D-дизайн ==== -->
      <div class="designer-cv-section__portfolio-category">
        <h4>{{ $t("cv.designerPortfolioMotionTitle") }}</h4>
        <div class="designer-cv-section__grid">
          <div
            v-for="(item, idx) in motionMedia"
            :key="idx"
            class="portfolio-item"
            @click="openFullscreen(item)"
          >
            <div class="portfolio-item__actions">
              <a
                v-if="item.link"
                :href="item.link"
                target="_blank"
                rel="noopener"
                class="portfolio-item__action-btn"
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
                @click.stop="openFullscreen(item)"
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
              v-lazy="hoveredIndex === idx ? item.src : item.placeholderSrc"
              :alt="item.alt"
              class="portfolio-item__media"
              @mouseover="setHovered(idx)"
              @mouseleave="unsetHovered"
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
        </div>
      </div>

      <!-- ==== Категория 2: UX/UI дизайн ==== -->
      <div class="designer-cv-section__portfolio-category">
        <h4>{{ $t("cv.designerPortfolioUxuiTitle") }}</h4>
        <div class="designer-cv-section__grid">
          <div
            v-for="(item, idx) in designerMedia"
            :key="idx"
            class="portfolio-item"
            @click="openFullscreen(item)"
          >
            <div class="portfolio-item__actions">
              <a
                v-if="item.link"
                :href="item.link"
                target="_blank"
                rel="noopener"
                class="portfolio-item__action-btn"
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
                @click.stop="openFullscreen(item)"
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

            <!-- Медиа: image/gif/video -->
            <img
              v-if="item.type === 'image'"
              v-lazy="item.src"
              :alt="item.alt"
              class="portfolio-item__media"
            />
            <img
              v-else-if="item.type === 'gif'"
              v-lazy="hoveredIndex === idx ? item.src : item.placeholderSrc"
              :alt="item.alt"
              class="portfolio-item__media"
              @mouseover="setHovered(idx)"
              @mouseleave="unsetHovered"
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

// Состояние для отслеживания наведения
const hoveredIndex = ref(null);

function setHovered(index) {
  hoveredIndex.value = index;
}

function unsetHovered() {
  hoveredIndex.value = null;
}

// Модель фуллскрина
const fullscreenItem = ref(null);
function openFullscreen(item) {
  fullscreenItem.value = item;
}
function closeFullscreen() {
  fullscreenItem.value = null;
}

// Функция для ленивой загрузки видео
function loadVideo(event) {
  const video = event.target;
  if (!video.dataset.loaded) {
    video.load();
    video.dataset.loaded = true;
  }
}
</script>

<style scoped>
.designer-cv-section {
  margin-bottom: 40px;
}

/* Заголовок, описание */
.designer-cv-section__title {
  font-size: 24px;
  margin-bottom: 10px;
  color: var(--color-text);
}

.designer-cv-section__description {
  margin-bottom: 20px;
  color: var(--color-text);
}

/* Навыки */
.designer-cv-section__skills {
  margin-top: 20px;
}
.designer-cv-section__skills-category {
  margin-bottom: 15px;
}

/* Опыт */
.designer-cv-section__experience {
  margin-top: 20px;
}

.designer-cv-section__job {
  margin-bottom: 15px;
}

.designer-cv-section__job-years {
  font-size: 0.9em;
  color: var(--color-text);
  opacity: 0.7;
}

.designer-cv-section__job-description {
  margin: 5px 0 0 0;
  color: var(--color-text);
}

/* Портфолио */
.designer-cv-section__portfolio {
  margin-top: 40px;
}

.designer-cv-section__portfolio-title {
  font-size: 20px;
  margin-bottom: 16px;
  color: var(--color-text);
}

/* Подкатегории внутри портфолио */
.designer-cv-section__portfolio-category {
  margin-bottom: 30px;
}

.designer-cv-section__portfolio-category h4 {
  font-size: 18px;
  margin-bottom: 10px;
  color: var(--color-text);
}

.designer-cv-section__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1rem;
}

.portfolio-item {
  position: relative;
  background: var(--color-button-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: var(--space-2);
  text-align: center;
  transition: background 0.3s, border-color 0.3s;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
}
.portfolio-item:hover {
  background: var(--color-button-hover);
  border-color: var(--color-primary);
}

.portfolio-item__actions {
  position: absolute;
  top: 5px;
  right: 5px;
  display: flex;
  gap: 6px;
}
.portfolio-item__action-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text);
  opacity: 0.7;
  transition: opacity 0.3s, color 0.3s;
}
.portfolio-item__action-btn:hover {
  opacity: 1;
  color: var(--color-primary);
}

/* Медиа */
.portfolio-item__media {
  display: block;
  border-radius: var(--radius-sm);
  margin-top: var(--space-3);
  width: 100%;
  object-fit: contain;
  object-position: center;
}

/* YouTube-thumbnail */
.portfolio-item__youtube-thumbnail {
  width: 100%;
  height: auto;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

/* Наложение с иконкой воспроизведения */
.play-button-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none; /* чтобы клики проходили через наложение */
}

/* img/gif/video => 200px */
.portfolio-item__media:not(.portfolio-item__youtube-thumbnail) {
  max-height: 200px;
}

.portfolio-item__caption {
  margin: 10px 0 0 0;
  font-size: 14px;
  color: var(--color-text);
}

</style>
