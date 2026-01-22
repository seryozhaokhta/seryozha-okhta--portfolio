import * as THREE from 'three'
import { BACKGROUND_SETTINGS, BACKGROUND_THEME_OVERRIDES } from '@/constants/three'
import { getCurrentThemeName, watchThemeChange } from '@/utils/theme'

const THEME_CSS_VARS = {
  start: '--scene-gradient-start',
  end: '--scene-gradient-end',
}

const getCssValue = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()

const resolveSettings = () => {
  const theme = getCurrentThemeName()
  const themeOverride = BACKGROUND_THEME_OVERRIDES[theme] || {}

  return {
    type: themeOverride.TYPE ?? BACKGROUND_SETTINGS.TYPE,
    color: themeOverride.COLOR ?? BACKGROUND_SETTINGS.COLOR,
    radial: { ...BACKGROUND_SETTINGS.RADIAL, ...(themeOverride.RADIAL || {}) },
    linear: { ...BACKGROUND_SETTINGS.LINEAR, ...(themeOverride.LINEAR || {}) },
  }
}

export const getSceneBackgroundType = () => resolveSettings().type

const resolveColor = (cssValue, fallback) =>
  cssValue && cssValue.length ? cssValue : fallback

const createGradientTexture = (canvas, ctx, gradient) => {
  if (!ctx) return null
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  return new THREE.CanvasTexture(canvas)
}

const createCanvas = () => {
  const canvas = document.createElement('canvas')
  canvas.width = 2048
  canvas.height = 2048
  return canvas
}

export const createSceneBackground = (scene) => {
  if (!scene) return

  const startVar = getCssValue(THEME_CSS_VARS.start)
  const endVar = getCssValue(THEME_CSS_VARS.end)
  const { type, color, radial, linear } = resolveSettings()

  if (type === 'solid') {
    const fallback = resolveColor(startVar, color)
    scene.background = new THREE.Color(fallback)
    return
  }

  if (type === 'radial') {
    const canvas = createCanvas()
    const centerX = radial.CENTER_X * canvas.width
    const centerY = radial.CENTER_Y * canvas.height
    const radius = radial.RADIUS * Math.max(canvas.width, canvas.height)

    const ctx = canvas.getContext('2d')
    const gradient = ctx?.createRadialGradient(
      centerX,
      centerY,
      0,
      centerX,
      centerY,
      radius
    )

    if (!gradient) return

    const startColor = new THREE.Color(
      resolveColor(startVar, radial.COLOR_START)
    )
    const endColor = new THREE.Color(resolveColor(endVar, radial.COLOR_END))

    gradient.addColorStop(
      0,
      `rgb(${Math.floor(startColor.r * 255)}, ${Math.floor(startColor.g * 255)}, ${Math.floor(startColor.b * 255)})`
    )
    gradient.addColorStop(
      1,
      `rgb(${Math.floor(endColor.r * 255)}, ${Math.floor(endColor.g * 255)}, ${Math.floor(endColor.b * 255)})`
    )

    const texture = createGradientTexture(canvas, ctx, gradient)
    if (texture) scene.background = texture
    return
  }

  if (type === 'linear') {
    const canvas = createCanvas()
    const angle = (linear.ANGLE * Math.PI) / 180
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const length = Math.sqrt(canvas.width ** 2 + canvas.height ** 2)

    const x1 = canvas.width / 2 - (cos * length) / 2
    const y1 = canvas.height / 2 - (sin * length) / 2
    const x2 = canvas.width / 2 + (cos * length) / 2
    const y2 = canvas.height / 2 + (sin * length) / 2

    const ctx = canvas.getContext('2d')
    const gradient = ctx?.createLinearGradient(x1, y1, x2, y2)

    if (!gradient) return

    const startColor = new THREE.Color(
      resolveColor(startVar, linear.COLOR_START)
    )
    const endColor = new THREE.Color(resolveColor(endVar, linear.COLOR_END))

    gradient.addColorStop(
      0,
      `rgb(${Math.floor(startColor.r * 255)}, ${Math.floor(startColor.g * 255)}, ${Math.floor(startColor.b * 255)})`
    )
    gradient.addColorStop(
      1,
      `rgb(${Math.floor(endColor.r * 255)}, ${Math.floor(endColor.g * 255)}, ${Math.floor(endColor.b * 255)})`
    )

    const texture = createGradientTexture(canvas, ctx, gradient)
    if (texture) scene.background = texture
  }
}

export const updateSceneBackground = (scene) => {
  if (!scene) return
  if (scene.background && scene.background.isTexture) {
    scene.background.dispose()
  }
  createSceneBackground(scene)
}

export const watchThemeBackground = (scene) =>
  watchThemeChange(() => updateSceneBackground(scene))
