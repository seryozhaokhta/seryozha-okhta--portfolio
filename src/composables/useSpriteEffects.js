import { gsap } from 'gsap'
import * as THREE from 'three'
import { SPRITE_EFFECTS, BLEND_MODES } from '@/constants/three'
import { resolveSpriteBlendModeName } from '@/utils/spriteBlend'

/**
 * Composable для управления эффектами спрайтов (прозрачность, blend-режимы)
 */
export function useSpriteEffects() {
    const mapBlendMode = (blendModeName) => {
        const name = blendModeName.toUpperCase()
        const blendModeMap = {
            'NORMAL': BLEND_MODES.NORMAL,
            'ADDITIVE': BLEND_MODES.ADDITIVE,
            'SUBTRACTIVE': BLEND_MODES.SUBTRACTIVE,
            'SUBTRACT': BLEND_MODES.SUBTRACTIVE, // Альтернативное название
            'MULTIPLY': BLEND_MODES.MULTIPLY,
            'NO_BLENDING': BLEND_MODES.NO_BLENDING,
            'NOBLENDING': BLEND_MODES.NO_BLENDING, // Альтернативное название
            'CUSTOM': BLEND_MODES.CUSTOM
        }

        return blendModeMap[name] || BLEND_MODES.ADDITIVE
    }

    const applyBlendMode = (sprite, blendModeName) => {
        if (!sprite.material) return

        const blendMode = mapBlendMode(blendModeName)
        sprite.material.blending = blendMode

        // Если Custom blending, настраиваем параметры
        if (blendMode === BLEND_MODES.CUSTOM) {
            // ═══════════════════════════════════════════════════════════════
            // НАСТРОЙКИ CUSTOM BLENDING - ИЗМЕНЯЙ ЗДЕСЬ!
            // ═══════════════════════════════════════════════════════════════

            // Пример 1: Эффект "Screen" (осветление)
            sprite.material.blendSrc = THREE.OneFactor
            sprite.material.blendDst = THREE.OneMinusSrcColorFactor
            sprite.material.blendEquation = THREE.AddEquation

            // Пример 2: Усиленное свечение (раскомментируй для использования)
            // sprite.material.blendSrc = THREE.SrcAlphaFactor
            // sprite.material.blendDst = THREE.OneFactor
            // sprite.material.blendEquation = THREE.AddEquation

            // Пример 3: Мягкое смешивание (раскомментируй для использования)
            // sprite.material.blendSrc = THREE.SrcAlphaFactor
            // sprite.material.blendDst = THREE.OneMinusSrcAlphaFactor
            // sprite.material.blendEquation = THREE.AddEquation

            // ═══════════════════════════════════════════════════════════════
            // ДОСТУПНЫЕ ФАКТОРЫ для blendSrc и blendDst:
            // ═══════════════════════════════════════════════════════════════
            // THREE.ZeroFactor              = 0
            // THREE.OneFactor               = 1
            // THREE.SrcColorFactor          = цвет источника
            // THREE.OneMinusSrcColorFactor  = 1 - цвет источника
            // THREE.SrcAlphaFactor          = альфа источника
            // THREE.OneMinusSrcAlphaFactor  = 1 - альфа источника
            // THREE.DstColorFactor          = цвет назначения
            // THREE.OneMinusDstColorFactor  = 1 - цвет назначения
            // THREE.DstAlphaFactor          = альфа назначения
            // THREE.OneMinusDstAlphaFactor  = 1 - альфа назначения
            //
            // ДОСТУПНЫЕ УРАВНЕНИЯ для blendEquation:
            // THREE.AddEquation             = source + destination
            // THREE.SubtractEquation        = source - destination
            // THREE.ReverseSubtractEquation = destination - source
            // THREE.MinEquation             = min(source, destination)
            // THREE.MaxEquation             = max(source, destination)
            // ═══════════════════════════════════════════════════════════════
        }

        // Сохраняем исходный blend-режим и параметры для восстановления
        sprite.userData.originalBlending = blendMode
        if (blendMode === BLEND_MODES.CUSTOM) {
            sprite.userData.originalBlendSrc = sprite.material.blendSrc
            sprite.userData.originalBlendDst = sprite.material.blendDst
            sprite.userData.originalBlendEquation = sprite.material.blendEquation
        }
    }

    /**
     * Применяет начальные эффекты к спрайту (прозрачность и blend-режим)
     * @param {THREE.Sprite} sprite - Спрайт для применения эффектов
     */
    const applyInitialEffects = (sprite) => {
        if (!sprite.material) return

        // Устанавливаем начальную прозрачность
        sprite.material.opacity = SPRITE_EFFECTS.DEFAULT_OPACITY
        sprite.material.transparent = true

        // Устанавливаем blend-режим и сохраняем его в userData для восстановления
        applyBlendMode(sprite, resolveSpriteBlendModeName())
    }

    /**
     * Анимирует спрайт к полной непрозрачности при наведении и отключает blend
     * @param {THREE.Sprite} sprite - Спрайт для анимации
     */
    const animateToFullOpacity = (sprite) => {
        if (!sprite.material) return

        // Отключаем blend-режим (возвращаем к Normal)
        sprite.material.blending = BLEND_MODES.NORMAL

        // Анимируем к полной непрозрачности
        gsap.to(sprite.material, {
            opacity: SPRITE_EFFECTS.HOVER_OPACITY,
            duration: SPRITE_EFFECTS.TRANSITION_DURATION,
            ease: 'power2.out'
        })
    }

    /**
     * Анимирует спрайт обратно к полупрозрачности и восстанавливает blend
     * @param {THREE.Sprite} sprite - Спрайт для анимации
     */
    const animateToDefaultOpacity = (sprite) => {
        if (!sprite.material) return

        // Восстанавливаем исходный blend-режим
        const originalBlending = sprite.userData.originalBlending || BLEND_MODES.ADDITIVE
        sprite.material.blending = originalBlending

        // Если был Custom blending, восстанавливаем параметры
        if (originalBlending === BLEND_MODES.CUSTOM && sprite.userData.originalBlendSrc) {
            sprite.material.blendSrc = sprite.userData.originalBlendSrc
            sprite.material.blendDst = sprite.userData.originalBlendDst
            sprite.material.blendEquation = sprite.userData.originalBlendEquation
        }

        // Анимируем обратно к полупрозрачности
        gsap.to(sprite.material, {
            opacity: SPRITE_EFFECTS.DEFAULT_OPACITY,
            duration: SPRITE_EFFECTS.TRANSITION_DURATION,
            ease: 'power2.out'
        })
    }

    /**
     * Обрабатывает наведение на спрайт
     * @param {THREE.Sprite} hoveredSprite - Спрайт под курсором
     * @param {Array} allSprites - Все спрайты в сцене
     */
    const handleSpriteHover = (hoveredSprite, allSprites) => {
        allSprites.forEach((sprite) => {
            if (sprite === hoveredSprite) {
                animateToFullOpacity(sprite)
            } else {
                animateToDefaultOpacity(sprite)
            }
        })
    }

    /**
     * Сбрасывает все спрайты к дефолтной прозрачности
     * @param {Array} allSprites - Все спрайты в сцене
     */
    const resetAllSprites = (allSprites) => {
        allSprites.forEach((sprite) => {
            animateToDefaultOpacity(sprite)
        })
    }

    const updateSpriteBlendMode = (allSprites) => {
        const blendModeName = resolveSpriteBlendModeName()
        allSprites.forEach((sprite) => {
            applyBlendMode(sprite, blendModeName)
        })
    }

    return {
        applyInitialEffects,
        applyBlendMode,
        mapBlendMode,
        animateToFullOpacity,
        animateToDefaultOpacity,
        handleSpriteHover,
        resetAllSprites,
        updateSpriteBlendMode
    }
}
