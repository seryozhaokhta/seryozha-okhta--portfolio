<template>
  <div class="preloader">
    <canvas
      ref="canvasRef"
      class="preloader__canvas"
      width="140"
      height="140"
    ></canvas>
    <div class="preloader__text">{{ Math.round(progress * 100) }}%</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

defineProps({
  progress: {
    type: Number,
    default: 0,
  },
});

const canvasRef = ref(null);
let ctx = null;
let offscreen = null;
let offscreenCtx = null;
let animationId = null;

const METABALL_SETTINGS = {
  BALL_COUNT: 3,
  MIN_RADIUS: 18,
  MAX_RADIUS: 28,
  SPEED: 0.35,
  THRESHOLD: 60, // Чем меньше, тем "мягче" и заметнее слипание
  CLUSTER_RADIUS: 20, // Насколько близко стартуют шарики
  SPREAD_SPEED: 0.25, // Скорость разлета шаров
  MAX_SPREAD: 30, // Максимальная дистанция разлета от центра
  WIGGLE: 6, // Небольшая "дрожь" для живости
  COLOR: [255, 255, 255],
};

const balls = [];
let spread = 0;
let time = 0;

const initMetaballs = (width, height) => {
  balls.length = 0;
  const centerX = width / 2;
  const centerY = height / 2;
  spread = 0;
  time = 0;
  for (let i = 0; i < METABALL_SETTINGS.BALL_COUNT; i += 1) {
    const radius =
      METABALL_SETTINGS.MIN_RADIUS +
      Math.random() * (METABALL_SETTINGS.MAX_RADIUS - METABALL_SETTINGS.MIN_RADIUS);
    const offsetX = (Math.random() - 0.5) * METABALL_SETTINGS.CLUSTER_RADIUS;
    const offsetY = (Math.random() - 0.5) * METABALL_SETTINGS.CLUSTER_RADIUS;
    const dirLen = Math.hypot(offsetX, offsetY) || 1;
    const dirX = offsetX / dirLen;
    const dirY = offsetY / dirLen;
    balls.push({
      baseX: centerX,
      baseY: centerY,
      dirX,
      dirY,
      phase: Math.random() * Math.PI * 2,
      r: radius,
    });
  }
};

const updateMetaballs = () => {
  spread = Math.min(METABALL_SETTINGS.MAX_SPREAD, spread + METABALL_SETTINGS.SPREAD_SPEED);
  time += 0.02;

  balls.forEach((ball, index) => {
    const wiggleX = Math.cos(time + ball.phase + index) * METABALL_SETTINGS.WIGGLE;
    const wiggleY = Math.sin(time + ball.phase + index) * METABALL_SETTINGS.WIGGLE;
    ball.x = ball.baseX + ball.dirX * spread + wiggleX;
    ball.y = ball.baseY + ball.dirY * spread + wiggleY;
  });
};

const drawMetaballs = () => {
  if (!ctx || !offscreenCtx) return;

  const { width, height } = ctx.canvas;
  offscreenCtx.clearRect(0, 0, width, height);

  // Рисуем "мягкие" круги с градиентом
  balls.forEach((ball) => {
    const gradient = offscreenCtx.createRadialGradient(
      ball.x,
      ball.y,
      ball.r * 0.2,
      ball.x,
      ball.y,
      ball.r
    );
    gradient.addColorStop(0, "rgba(255, 255, 255, 0.9)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    offscreenCtx.fillStyle = gradient;
    offscreenCtx.beginPath();
    offscreenCtx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    offscreenCtx.fill();
  });

  // Применяем порог для эффекта "слипания"
  const imageData = offscreenCtx.getImageData(0, 0, width, height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3];
    if (alpha < METABALL_SETTINGS.THRESHOLD) {
      data[i + 3] = 0;
    } else {
      data[i] = METABALL_SETTINGS.COLOR[0];
      data[i + 1] = METABALL_SETTINGS.COLOR[1];
      data[i + 2] = METABALL_SETTINGS.COLOR[2];
      data[i + 3] = 255;
    }
  }

  ctx.clearRect(0, 0, width, height);
  ctx.putImageData(imageData, 0, 0);
};

const draw = () => {
  if (!ctx) return;

  updateMetaballs();
  drawMetaballs();

  animationId = requestAnimationFrame(draw);
};

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  ctx = canvas.getContext("2d");
  offscreen = document.createElement("canvas");
  offscreen.width = canvas.width;
  offscreen.height = canvas.height;
  offscreenCtx = offscreen.getContext("2d");
  initMetaballs(canvas.width, canvas.height);
  draw();
});

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId);
});
</script>
