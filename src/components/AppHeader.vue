<template>
  <header class="app-header">
    <router-link to="/" class="app-header__brand" aria-label="Home">
      <img src="@/assets/logo.svg" alt="" class="app-header__logo" />
    </router-link>
    <div class="app-header__actions">
      <router-link
        to="/cv"
        class="app-header__button app-header__button--link"
        :aria-label="t('header.cvButton')"
      >
        {{ t("header.cvButton") }}
      </router-link>
      <button
        class="app-header__button"
        type="button"
        :aria-label="languageAriaLabel"
        @click="toggleLanguage"
      >
        {{ languageButtonLabel }}
      </button>
      <button
        class="app-header__button"
        type="button"
        :aria-label="themeAriaLabel"
        @click="toggleTheme"
      >
        {{ themeButtonLabel }}
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
const theme = ref("dark");

const nextLocale = computed(() => (locale.value === "ru" ? "en" : "ru"));
const languageButtonLabel = computed(() =>
  t(`header.languageShort.${nextLocale.value}`)
);
const languageAriaLabel = computed(() =>
  t("header.languageLabel", { language: languageButtonLabel.value })
);

const nextTheme = computed(() => (theme.value === "dark" ? "light" : "dark"));
const themeButtonLabel = computed(() =>
  t(`header.themeShort.${nextTheme.value}`)
);
const themeAriaLabel = computed(() =>
  t("header.themeLabel", { theme: themeButtonLabel.value })
);

const applyTheme = (value) => {
  theme.value = value;
  document.documentElement.dataset.theme = value;
  localStorage.setItem("theme", value);
};

const applyLocale = (value) => {
  locale.value = value;
  document.documentElement.lang = value;
  localStorage.setItem("locale", value);
};

const toggleTheme = () => {
  applyTheme(nextTheme.value);
};

const toggleLanguage = () => {
  applyLocale(nextLocale.value);
};

onMounted(() => {
  const storedTheme =
    localStorage.getItem("theme") ||
    document.documentElement.dataset.theme ||
    "dark";
  applyTheme(storedTheme);

  const storedLocale = localStorage.getItem("locale") || locale.value;
  applyLocale(storedLocale);
});
</script>
