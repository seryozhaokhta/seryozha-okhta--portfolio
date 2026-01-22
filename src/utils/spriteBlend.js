import { SPRITE_BLEND_BY_THEME, SPRITE_EFFECTS } from '@/constants/three'
import { getCurrentThemeName } from '@/utils/theme'
import { getSceneBackgroundType } from '@/utils/sceneBackground'

export const resolveSpriteBlendModeName = () => {
  const theme = getCurrentThemeName()
  const backgroundType = getSceneBackgroundType()
  const themeOverrides = SPRITE_BLEND_BY_THEME[theme] || {}

  return themeOverrides[backgroundType] || SPRITE_EFFECTS.DEFAULT_BLEND_MODE
}
