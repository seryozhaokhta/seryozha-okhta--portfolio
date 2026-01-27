<template>
  <section class="cv-section">
    <!-- Заголовок / описание -->
    <!-- <h2 class="cv-section__title">{{ $t("cv.developer.title") }}</h2> -->
    <DownloadResumeButton
      :buttonTitle="$t('cv.developer.downloadResumeButtonTitle')"
      :resumeLink="developerData.resumeLink"
    />

    <p class="cv-section__description">
      {{ $t("cv.developer.description") }}
    </p>

    <!-- Навыки -->
    <div class="cv-section__skills">
      <h3>{{ $t("cv.developer.skills.title") }}</h3>

      <div class="cv-section__skills-category">
        <ul>
          <!-- Языки -->
          <li class="cv-section__skill-group">
            <strong>{{ $t("cv.skillsLabels.languages") }}</strong>
            <ul>
              <li v-for="lang in developerData.skills.languages" :key="lang">
                {{ lang }}
              </li>
            </ul>
          </li>

          <!-- Фреймворки -->
          <li class="cv-section__skill-group">
            <strong>{{ $t("cv.skillsLabels.frameworks") }}</strong>
            <ul>
              <li
                v-for="framework in developerData.skills.frameworks"
                :key="framework"
              >
                {{ framework }}
              </li>
            </ul>
          </li>

          <!-- Прочее -->
          <li class="cv-section__skill-group">
            <strong>{{ $t("cv.skillsLabels.other") }}</strong>
            <ul>
              <li v-for="item in developerData.skills.other" :key="item">
                {{ item }}
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>

    <!-- Опыт работы -->
    <div class="cv-section__experience">
      <h3>{{ developerData.experienceTitle }}</h3>
      <div
        class="cv-section__job"
        v-for="(job, index) in developerData.experience"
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

    <!-- Портфолио -->
    <div class="cv-section__portfolio">
      <h3 class="cv-section__portfolio-title">
        {{ $t("cv.developerPortfolioTitle") || "My Dev Projects" }}
      </h3>

      <!-- === Первая категория: Основные проекты === -->
      <div class="cv-section__portfolio-category">
        <h4>
          {{ $t("cv.developerPortfolioMainProjectsTitle") || "Main Projects" }}
        </h4>
        <div class="cv-section__grid">
          <PortfolioItem
            v-for="(item, idx) in developerMedia"
            :key="idx"
            :item="item"
            @click="openFullscreen"
          />
        </div>
      </div>

      <!-- === Вторая категория: Дополнительные проекты === -->
      <div class="cv-section__portfolio-category">
        <h4>
          {{
            $t("cv.developerPortfolioAdditionalProjectsTitle") ||
            "Additional Projects"
          }}
        </h4>
        <div class="cv-section__grid">
          <PortfolioItem
            v-for="(item, idx) in developerAdditionalMedia"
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
const { getDeveloperAssetUrl, getDeveloperPlaceholderUrl } = useCvAssets();

// Получаем данные из локалей
const developerData = computed(() => {
  const messages = locale.value === "en" ? cvEn.cv.developer : cvRu.cv.developer;
  return {
    skills: messages.skills,
    experienceTitle: messages.experienceTitle,
    experience: messages.experience,
    resumeLink: ""
  };
});

// Основные проекты
const developerMedia = [
  {
    type: "image",
    src: getDeveloperAssetUrl('torUlven'),
    alt: "Tor Ulven's Stein og Speil web app screenshot",
    caption:
      "An interactive web app dedicated to Tor Ulven's book 'Stein og Speil'.",
    link: "https://tor-ulven-stein-og-speil.vercel.app/",
  },
  {
    type: "image",
    src: getDeveloperAssetUrl('smartGreenhouses'),
    alt: "Video snippet of a coding session",
    caption:
      "Snippet of a coding session for a start-up project, Smart Greenhouses.",
    link: "https://greenhouse-react.vercel.app/",
  },
  {
    type: "image",
    src: getDeveloperAssetUrl('theKnight'),
    alt: "The Knight in the Panther's Skin web app screenshot",
    caption:
      "A website dedicated to the Georgian literary masterpiece 'The Knight in the Panther's Skin'.",
    link: "https://the-knight-in-the-panther-s-skin.vercel.app/",
  },
  {
    type: "gif",
    src: getDeveloperAssetUrl('enheduanna'),
    alt: "3D data visualization of Enheduanna",
    caption:
      "A website dedicated to Enheduanna, the first known author in history. Includes interactive 3D visualization.",
    link: "https://enheduanna.vercel.app/",
    placeholderSrc: getDeveloperPlaceholderUrl('enheduanna'),
  },
];

// Дополнительные проекты
const developerAdditionalMedia = [
  {
    type: "gif",
    src: getDeveloperAssetUrl('flowerOfParticles'),
    alt: "Flower of Particles Project",
    caption:
      "A generative art sketch using p5.js. Experimenting with particle systems.",
    link: "https://openprocessing.org/sketch/1950042",
    placeholderSrc: getDeveloperPlaceholderUrl('flowerOfParticles'),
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
