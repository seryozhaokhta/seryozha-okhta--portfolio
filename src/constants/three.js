export const CAMERA_SETTINGS = {
    FOV: 50,
    NEAR: 0.1,
    FAR: 2000,
    INITIAL_DISTANCE: 300
}

export const CONTROLS_SETTINGS = {
    ENABLE_DAMPING: true,
    DAMPING_FACTOR: 0.1,
    SCREEN_SPACE_PANNING: false,
    MIN_DISTANCE: 10,
    MAX_DISTANCE: 300
}

export const SPHERE_SETTINGS = {
    RADIUS: 20
}

export const RANDOM_SETTINGS = {
    MAX_RADIUS: 20
}

export const GRID_SETTINGS = {
    SPACING: 8,
    GOLDEN_RATIO: 1.618,
    SCALE_FACTOR: 0.8,
    RANDOM_FACTOR: 0.3
}

export const LINE_SETTINGS = {
    MIN_SPACING: 5,
    YEAR_MULTIPLIER: 0.5
}

export const SPRITE_SETTINGS = {
    SCALE: 5,
    ASPECT_RATIO_MULTIPLIER: 1
}

// Настройки эффектов спрайтов
export const SPRITE_EFFECTS = {
    DEFAULT_OPACITY: 0.3,      // Прозрачность по умолчанию (0-1)
    HOVER_OPACITY: 1.0,        // Прозрачность при наведении
    DEFAULT_BLEND_MODE: 'Subtractive', // См. BLEND_MODES ниже для всех доступных режимов
    TRANSITION_DURATION: 0.3   // Длительность анимации прозрачности
}

// Настройки наложения спрайтов в зависимости от темы и типа фона.
// Значения берутся как название режима (строка), если не найдено — DEFAULT_BLEND_MODE.
export const SPRITE_BLEND_BY_THEME = {
    light: {
        linear: 'Subtractive',
        radial: 'Subtractive',
        solid: 'Multiply'
    },
    dark: {
        linear: 'Additive',
        radial: 'Additive',
        solid: 'Normal'
    }
}

/**
 * Blend-режимы Three.js (режимы наложения цветов)
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * ВАЖНО: Разница между NoBlending и Normal
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 'NoBlending' (0):
 *   - ИГНОРИРУЕТ альфа-канал полностью
 *   - Даже если opacity < 1, пиксель будет полностью непрозрачным
 *   - Используется когда transparency = false
 *   - Быстрее по производительности (нет расчетов смешивания)
 *   - Пример: opacity = 0.5, но спрайт все равно полностью видим
 * 
 * 'Normal' (1):
 *   - УЧИТЫВАЕТ альфа-канал (opacity)
 *   - Прозрачность работает правильно
 *   - Используется когда transparency = true
 *   - Формула: result = source * alpha + destination * (1 - alpha)
 *   - Пример: opacity = 0.5 → спрайт полупрозрачный
 * 
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * 'NoBlending' (0) — Без смешивания
 *   Использование: Для полностью непрозрачных объектов без прозрачности
 *   Особенности: Игнорирует alpha-канал, быстрее по производительности
 *   Когда использовать: opacity всегда = 1.0, transparency = false
 *   Формула: result = source (без учета альфа)
 * 
 * 'Normal' (1) — Обычное смешивание (ALPHA BLENDING)
 *   Использование: Стандартный режим для прозрачных объектов
 *   Особенности: Правильно учитывает opacity, создает реалистичную прозрачность
 *   Когда использовать: Нужна нормальная прозрачность (opacity < 1.0)
 *   Формула: result = source * alpha + destination * (1 - alpha)
 *   Пример: opacity 0.3 = 30% видимости, 70% фона просвечивает
 * 
 * 'Additive' (2) — Аддитивное смешивание (ADDITIVE BLENDING)
 *   Использование: Эффекты свечения, частицы, светящиеся объекты
 *   Особенности: Складывает цвета, яркие области становятся ярче
 *   Когда использовать: Нужен эффект свечения, светящиеся частицы
 *   Формула: result = source + destination
 *   Пример: Белый на черном = белый, белый на белом = очень яркий белый
 *   Визуальный эффект: Объекты "светятся", создают ореол
 * 
 * 'Subtractive' (3) — Вычитающее смешивание (SUBTRACTIVE BLENDING)
 *   Использование: Тени, затемнение, темные эффекты
 *   Особенности: Вычитает цвета, затемняет изображение
 *   Когда использовать: Нужны тени, затемнение, темные переходы
 *   Формула: result = destination - source
 *   Пример: Белый на черном = черный, черный на белом = серый
 *   Визуальный эффект: Объекты "выжигают" свет, создают темные области
 *   Альтернативные названия: 'Subtract' (тоже работает)
 * 
 * 'Multiply' (4) — Умножение цветов (MULTIPLY BLENDING)
 *   Использование: Затемнение, создание глубины, насыщенные эффекты
 *   Особенности: Умножает цвета, темные области становятся темнее
 *   Когда использовать: Нужно затемнение, глубина, насыщенность
 *   Формула: result = source * destination
 *   Пример: Белый на черном = черный, черный на белом = черный
 *   Визуальный эффект: Объекты затемняют фон, создают глубину
 * 
 * 'Custom' (5) — Кастомное смешивание (CUSTOM BLENDING)
 *   Использование: Продвинутые эффекты, нестандартные смешивания
 *   Особенности: Полный контроль над формулой смешивания
 *   Когда использовать: Нужны уникальные эффекты, которых нет в стандартных режимах
 *   
 *   ═══════════════════════════════════════════════════════════════════
 *   КАК НАСТРОИТЬ CUSTOM BLENDING:
 *   ═══════════════════════════════════════════════════════════════════
 *   
 *   1. Установи BLEND_MODE: 'Custom'
 *   
 *   2. В useSpriteEffects.js в applyInitialEffects() добавь:
 *   
 *      sprite.material.blending = THREE.CustomBlending
 *      
 *      // Источник (source) - что берем из спрайта
 *      sprite.material.blendSrc = THREE.SrcAlphaFactor        // или другой фактор
 *      
 *      // Назначение (destination) - что берем из фона
 *      sprite.material.blendDst = THREE.OneMinusSrcAlphaFactor // или другой фактор
 *      
 *      // Уравнение смешивания
 *      sprite.material.blendEquation = THREE.AddEquation      // или Subtract/Multiply
 *   
 *   ═══════════════════════════════════════════════════════════════════
 *   ДОСТУПНЫЕ ФАКТОРЫ (blendSrc, blendDst):
 *   ═══════════════════════════════════════════════════════════════════
 *   
 *   THREE.ZeroFactor              = 0
 *   THREE.OneFactor               = 1
 *   THREE.SrcColorFactor          = source color
 *   THREE.OneMinusSrcColorFactor  = 1 - source color
 *   THREE.SrcAlphaFactor          = source alpha
 *   THREE.OneMinusSrcAlphaFactor  = 1 - source alpha
 *   THREE.DstColorFactor          = destination color
 *   THREE.OneMinusDstColorFactor  = 1 - destination color
 *   THREE.DstAlphaFactor          = destination alpha
 *   THREE.OneMinusDstAlphaFactor  = 1 - destination alpha
 *   
 *   ═══════════════════════════════════════════════════════════════════
 *   ДОСТУПНЫЕ УРАВНЕНИЯ (blendEquation):
 *   ═══════════════════════════════════════════════════════════════════
 *   
 *   THREE.AddEquation             = source + destination
 *   THREE.SubtractEquation        = source - destination
 *   THREE.ReverseSubtractEquation = destination - source
 *   THREE.MinEquation             = min(source, destination)
 *   THREE.MaxEquation             = max(source, destination)
 *   
 *   ═══════════════════════════════════════════════════════════════════
 *   ПРИМЕРЫ CUSTOM BLENDING:
 *   ═══════════════════════════════════════════════════════════════════
 *   
 *   // Пример 1: Эффект "Screen" (осветление)
 *   blendSrc: THREE.OneFactor
 *   blendDst: THREE.OneMinusSrcColorFactor
 *   blendEquation: THREE.AddEquation
 *   Формула: result = source + destination * (1 - source)
 *   
 *   // Пример 2: Эффект "Overlay" (комбинация Multiply и Screen)
 *   // Требует шейдера или сложной логики
 *   
 *   // Пример 3: Эффект "Soft Light"
 *   blendSrc: THREE.DstColorFactor
 *   blendDst: THREE.SrcColorFactor
 *   blendEquation: THREE.AddEquation
 *   
 *   ═══════════════════════════════════════════════════════════════════
 *   ГДЕ НАСТРАИВАТЬ:
 *   ═══════════════════════════════════════════════════════════════════
 *   
 *   В src/composables/useSpriteEffects.js в функции applyInitialEffects()
 *   добавь проверку на 'Custom' и настрой blendSrc, blendDst, blendEquation
 */
export const BLEND_MODES = {
    NO_BLENDING: 0,        // THREE.NoBlending - без смешивания (игнорирует alpha)
    NORMAL: 1,             // THREE.NormalBlending - обычное смешивание (учитывает alpha)
    ADDITIVE: 2,           // THREE.AdditiveBlending - аддитивное (свечение)
    SUBTRACTIVE: 3,        // THREE.SubtractiveBlending - вычитающее (затемнение)
    MULTIPLY: 4,           // THREE.MultiplyBlending - умножение (темные эффекты)
    CUSTOM: 5              // THREE.CustomBlending - кастомное смешивание
}

export const ANIMATION_SETTINGS = {
    POSITION_DURATION: 1,
    CAMERA_DURATION: 2.0, // Быстрое прямолинейное движение
    RESET_DURATION: 1.2,  // Быстрый возврат
    EASE: 'power2.out',
    CAMERA_EASE: 'none' // Линейная интерполяция для прямой линии
}

// Настройки фона сцены.
// Основной источник цвета - CSS переменные:
// --scene-gradient-start / --scene-gradient-end
// Если переменные не заданы, используются значения ниже.
export const BACKGROUND_SETTINGS = {
    TYPE: 'linear', // 'solid' | 'radial' | 'linear'

    // Для solid (сплошной цвет)
    COLOR: 0x000000, // Черный цвет в hex

    // Для radial (радиальный градиент)
    RADIAL: {
        CENTER_X: 0.5,      // Центр градиента по X (0-1)
        CENTER_Y: 0.5,      // Центр градиента по Y (0-1)
        RADIUS: 0.8,        // Радиус градиента (0-1)
        COLOR_START: 0x1a1a1a, // Цвет в центре
        COLOR_END: 0x000000    // Цвет на краях
    },

    // Для linear (линейный градиент)
    LINEAR: {
        ANGLE: 180,          // Угол градиента в градусах
        COLOR_START: 0xf0f0f0, // Начальный цвет
        COLOR_END: 0x2e2e2e    // Конечный цвет
    }
}

// Переопределения фона по теме.
// Можно менять TYPE и параметры градиента для каждой темы.
// Цвета ниже используются как fallback, если CSS переменные не заданы.
export const BACKGROUND_THEME_OVERRIDES = {
    light: {
        TYPE: 'linear',
        LINEAR: {
            ANGLE: 180,
            COLOR_START: 0xf6f7ff,
            COLOR_END: 0xc9d1e8
        }
    },
    dark: {
        TYPE: 'linear',
        LINEAR: {
            ANGLE: 180,
            COLOR_START: 0x10131a,
            COLOR_END: 0x0b0b0b
        }
    }
}