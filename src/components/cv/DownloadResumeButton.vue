<template>
  <div class="download-resume-button">
    <button @click="downloadResume" :disabled="isGenerating">
      {{ isGenerating ? $t('cv.generatingPdf') : buttonTitle }}
    </button>

    <!-- Оверлей загрузки -->
    <Teleport to="body">
      <div v-if="isGenerating" class="pdf-generation-overlay">
        <div class="pdf-generation-content">
          <div class="pdf-generation-spinner"></div>
          <div class="pdf-generation-text">{{ $t('cv.generatingPdf') }}</div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script>
import html2pdf from "html2pdf.js";

export default {
  props: {
    buttonTitle: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      isGenerating: false,
    };
  },
  methods: {
    async downloadResume() {
      // 1. Находим элемент
      const resumePage = document.getElementById("cv-page");
      if (!resumePage) {
        console.error("CV element not found");
        return;
      }

      this.isGenerating = true;

      // 2. Добавляем класс для применения "печатных" стилей
      document.body.classList.add("generating-pdf");

      // Даем браузеру время перерисовать стили
      await new Promise((resolve) => setTimeout(resolve, 300));

      // 3. Настройки html2pdf
      const opt = {
        margin: [0, 0, 0, 0],
        filename: "resume.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
          scrollY: 0,
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
      };

      // 4. Генерация
      html2pdf()
        .from(resumePage)
        .set(opt)
        .save()
        .then(() => {
          console.log("PDF Saved");
        })
        .catch((err) => {
          console.error("PDF Generation Error:", err);
        })
        .finally(() => {
          // 5. Убираем класс и возвращаем состояние
          document.body.classList.remove("generating-pdf");
          this.isGenerating = false;
        });
    },
  },
};
</script>

<style scoped>
/* Локальные стили не нужны для оверлея, так как он в Teleport to body.
   Но мы можем добавить стили для оверлея глобально или в print.css. 
   Так как это компонент, лучше добавить стили здесь, но они должны быть глобальными
   или через :global(), либо просто в print.css, который уже глобальный.
   
   Добавим их в print.css для чистоты.
*/
</style>
