import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { gsap } from 'gsap'
import { useShapePositions } from './useShapePositions'
import { useCameraControls } from './useCameraControls'
import {
    CAMERA_SETTINGS,
    CONTROLS_SETTINGS,
    SPRITE_SETTINGS,
    ANIMATION_SETTINGS,
    BACKGROUND_SETTINGS
} from '@/constants/three'
import { useSpriteEffects } from './useSpriteEffects'

export function useThreeScene(getArtworks, getShape) {
    const sceneContainer = ref(null)
    const tooltip = ref({ visible: false, content: '', x: 0, y: 0 })
    const loadingState = ref({ isLoading: true, progress: 0 })

    let scene, camera, renderer, controls, animationId
    const sprites = []
    const targetPositions = []

    // Raycaster для обнаружения пересечений
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    // Отслеживание двойных кликов
    let lastClickTime = 0
    const DOUBLE_CLICK_DELAY = 300 // ms

    const { updateTargetPositions } = useShapePositions()
    const { applyInitialEffects, handleSpriteHover, resetAllSprites } = useSpriteEffects()

    // Создаем camera controls без параметров - они будут переданы позже
    const { cameraState, handleKeyDown, handleDoubleClick, setCameraControls } = useCameraControls()

    const setPointerFromClient = (clientX, clientY) => {
        mouse.x = (clientX / window.innerWidth) * 2 - 1
        mouse.y = -(clientY / window.innerHeight) * 2 + 1
        raycaster.setFromCamera(mouse, camera)
    }

    const getIntersectedSprite = () => {
        const intersects = raycaster.intersectObjects(sprites)
        return intersects.length > 0 ? intersects[0].object : null
    }

    const applyHoverEffects = (intersected) => {
        if (intersected) {
            handleSpriteHover(intersected, sprites)
        } else {
            resetAllSprites(sprites)
        }
    }

    const updateTooltip = (intersected, clientX, clientY) => {
        if (!intersected) {
            tooltip.value.visible = false
            return
        }

        const data = intersected.userData
        const zoomHint = cameraState.value.isZoomed && cameraState.value.targetSpriteId === intersected.userData.id
            ? 'ESC или двойной клик для возврата'
            : 'Двойной клик для приближения'

        tooltip.value = {
            visible: true,
            content: `Название: ${data.title}, Год: ${data.year}, Автор: ${data.artist}, Период: ${data.period}\n${zoomHint}`,
            x: clientX,
            y: clientY,
        }
    }

    /**
     * Создает фон для сцены на основе настроек
     * @param {THREE.Scene} scene - Сцена Three.js
     */
    const createSceneBackground = (scene) => {
        const { TYPE, COLOR, RADIAL, LINEAR } = BACKGROUND_SETTINGS

        if (TYPE === 'solid') {
            // Сплошной цвет
            scene.background = new THREE.Color(COLOR)
        } else if (TYPE === 'radial') {
            // Радиальный градиент через Canvas
            const canvas = document.createElement('canvas')
            canvas.width = 2048
            canvas.height = 2048
            const ctx = canvas.getContext('2d')

            const centerX = RADIAL.CENTER_X * canvas.width
            const centerY = RADIAL.CENTER_Y * canvas.height
            const radius = RADIAL.RADIUS * Math.max(canvas.width, canvas.height)

            const gradient = ctx.createRadialGradient(
                centerX, centerY, 0,
                centerX, centerY, radius
            )

            // Конвертируем hex в rgb
            const startColor = new THREE.Color(RADIAL.COLOR_START)
            const endColor = new THREE.Color(RADIAL.COLOR_END)

            gradient.addColorStop(0, `rgb(${Math.floor(startColor.r * 255)}, ${Math.floor(startColor.g * 255)}, ${Math.floor(startColor.b * 255)})`)
            gradient.addColorStop(1, `rgb(${Math.floor(endColor.r * 255)}, ${Math.floor(endColor.g * 255)}, ${Math.floor(endColor.b * 255)})`)

            ctx.fillStyle = gradient
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            const texture = new THREE.CanvasTexture(canvas)
            scene.background = texture
        } else if (TYPE === 'linear') {
            // Линейный градиент через Canvas
            const canvas = document.createElement('canvas')
            canvas.width = 2048
            canvas.height = 2048
            const ctx = canvas.getContext('2d')

            const angle = (LINEAR.ANGLE * Math.PI) / 180
            const cos = Math.cos(angle)
            const sin = Math.sin(angle)
            const length = Math.sqrt(canvas.width * canvas.width + canvas.height * canvas.height)

            const x1 = canvas.width / 2 - (cos * length) / 2
            const y1 = canvas.height / 2 - (sin * length) / 2
            const x2 = canvas.width / 2 + (cos * length) / 2
            const y2 = canvas.height / 2 + (sin * length) / 2

            const gradient = ctx.createLinearGradient(x1, y1, x2, y2)

            const startColor = new THREE.Color(LINEAR.COLOR_START)
            const endColor = new THREE.Color(LINEAR.COLOR_END)

            gradient.addColorStop(0, `rgb(${Math.floor(startColor.r * 255)}, ${Math.floor(startColor.g * 255)}, ${Math.floor(startColor.b * 255)})`)
            gradient.addColorStop(1, `rgb(${Math.floor(endColor.r * 255)}, ${Math.floor(endColor.g * 255)}, ${Math.floor(endColor.b * 255)})`)

            ctx.fillStyle = gradient
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            const texture = new THREE.CanvasTexture(canvas)
            scene.background = texture
        }
    }

    // Инициализация сцены
    const initScene = async () => {
        scene = new THREE.Scene()

        // Установка фона сцены
        createSceneBackground(scene)

        const aspectRatio = window.innerWidth / window.innerHeight
        camera = new THREE.PerspectiveCamera(
            CAMERA_SETTINGS.FOV,
            aspectRatio,
            CAMERA_SETTINGS.NEAR,
            CAMERA_SETTINGS.FAR
        )

        renderer = new THREE.WebGLRenderer({ antialias: true })
        renderer.setSize(window.innerWidth, window.innerHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        sceneContainer.value.appendChild(renderer.domElement)

        // Настройка OrbitControls
        controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = CONTROLS_SETTINGS.ENABLE_DAMPING
        controls.dampingFactor = CONTROLS_SETTINGS.DAMPING_FACTOR
        controls.screenSpacePanning = CONTROLS_SETTINGS.SCREEN_SPACE_PANNING
        controls.minDistance = CONTROLS_SETTINGS.MIN_DISTANCE
        controls.maxDistance = CONTROLS_SETTINGS.MAX_DISTANCE

        // Передать camera и controls в camera controls composable
        setCameraControls(camera, controls)

        // Обработчики событий
        window.addEventListener('resize', onWindowResize)
        window.addEventListener('mousemove', onMouseMove)
        window.addEventListener('click', onMouseClick)
        window.addEventListener('touchstart', onTouchStart)
        window.addEventListener('touchmove', onTouchMove)
        window.addEventListener('touchend', onTouchEnd)
        window.addEventListener('keydown', handleKeyDown)

        // Создание спрайтов
        await createSprites()
        targetPositions.length = 0
        targetPositions.push(...updateTargetPositions(getShape(), sprites, getArtworks()))

        // Настройка камеры после создания спрайтов
        adjustCamera(true)

        // Анимация спрайтов к целевым позициям
        animateToTargetPositions()
    }

    // Обработчик изменения размера окна
    const onWindowResize = () => {
        const width = window.innerWidth
        const height = window.innerHeight
        renderer.setSize(width, height)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
    }

    // Обработчики сенсорных событий
    const onTouchStart = (event) => {
        if (typeof controls.handleTouchStart === 'function') {
            controls.handleTouchStart(event)
        }
    }

    const onTouchMove = (event) => {
        if (typeof controls.handleTouchMove === 'function') {
            controls.handleTouchMove(event)
        }

        // Обработка эффектов при движении пальца (аналог onMouseMove)
        if (event.touches.length === 1) {
            const touch = event.touches[0]
            setPointerFromClient(touch.clientX, touch.clientY)
            const intersected = getIntersectedSprite()
            applyHoverEffects(intersected)
        }
    }

    // Обработчик движения мыши для подсказок
    const onMouseMove = (event) => {
        setPointerFromClient(event.clientX, event.clientY)
        const intersected = getIntersectedSprite()
        updateTooltip(intersected, event.clientX, event.clientY)
        applyHoverEffects(intersected)
    }

    // Обработчик клика для двойных кликов
    const onMouseClick = () => {
        const currentTime = Date.now()
        const timeDiff = currentTime - lastClickTime

        // Проверяем двойной клик
        if (timeDiff < DOUBLE_CLICK_DELAY) {
            const intersected = getIntersectedSprite()
            if (intersected) {
                handleDoubleClick(intersected)
            }
        }

        lastClickTime = currentTime
    }

    // Обработчик окончания касания для двойных тапов
    const onTouchEnd = (event) => {
        const currentTime = Date.now()
        const timeDiff = currentTime - lastClickTime

        if (timeDiff < DOUBLE_CLICK_DELAY && event.changedTouches.length === 1) {
            const touch = event.changedTouches[0]
            setPointerFromClient(touch.clientX, touch.clientY)
            const intersected = getIntersectedSprite()
            if (intersected) {
                handleDoubleClick(intersected)
            }
        }

        lastClickTime = currentTime
    }

    // Функция для создания спрайтов
    const createSprites = async () => {
        // Очистка существующих спрайтов
        sprites.forEach((sprite) => {
            scene.remove(sprite)
            if (sprite.material.map) sprite.material.map.dispose()
            sprite.material.dispose()
        })
        sprites.length = 0

        const loader = new THREE.TextureLoader()
        loader.setCrossOrigin('anonymous')

        const artworks = getArtworks()
        if (!artworks || !Array.isArray(artworks)) {
            loadingState.value.isLoading = false
            loadingState.value.progress = 1
            return
        }

        const total = artworks.length
        let loadedCount = 0

        const updateProgress = () => {
            const progress = total === 0 ? 1 : loadedCount / total
            loadingState.value.progress = progress
            if (loadedCount >= total) {
                loadingState.value.isLoading = false
            }
        }

        loadingState.value.isLoading = true
        loadingState.value.progress = 0

        if (total === 0) {
            loadingState.value.progress = 1
            loadingState.value.isLoading = false
            return
        }

        const loadPromises = artworks.map(async (artwork) => {
            try {
                // Получаем URL из первого варианта или основного URL
                const url = artwork.variants ? artwork.variants[0].url : artwork.url
                if (!url) {
                    console.warn(`Пропущено изображение без URL для работы: ${artwork.id}`)
                    return
                }
                const texture = await new Promise((resolve, reject) => {
                    loader.load(url, resolve, undefined, reject)
                })

                // Оптимизация для мобильных: меньше памяти и быстрее загрузка
                texture.generateMipmaps = false
                texture.minFilter = THREE.LinearFilter

                const aspectRatio = texture.image.width / texture.image.height
                const spriteMaterial = new THREE.SpriteMaterial({ map: texture })
                const sprite = new THREE.Sprite(spriteMaterial)

                const scale = SPRITE_SETTINGS.SCALE
                sprite.scale.set(scale * aspectRatio, scale, scale)

                // Установка начальной позиции всех спрайтов в центр сцены
                sprite.position.set(0, 0, 0)

                // Хранение данных произведения в спрайте
                sprite.userData = {
                    id: artwork.id,
                    title: artwork.title,
                    year: artwork.year,
                    artist: artwork.artist,
                    period: artwork.period,
                }

                // Применяем начальные эффекты (прозрачность и blend)
                applyInitialEffects(sprite)

                sprites.push(sprite)
                scene.add(sprite)
            } catch (err) {
                console.error(`Ошибка загрузки текстуры ${artwork.url}:`, err)
            } finally {
                loadedCount += 1
                updateProgress()
            }
        })

        await Promise.all(loadPromises)
        loadingState.value.progress = 1
        loadingState.value.isLoading = false
    }

    // Функция для настройки камеры с возможной анимацией при инициализации
    const adjustCamera = (initial = false) => {
        // Вычисление границ всех спрайтов
        const boundingBox = new THREE.Box3()
        sprites.forEach((sprite) => {
            boundingBox.expandByObject(sprite)
        })

        const center = new THREE.Vector3()
        boundingBox.getCenter(center)

        const size = new THREE.Vector3()
        boundingBox.getSize(size)

        // Определение позиции камеры на основе размера сцены и FOV
        const maxDim = Math.max(size.x, size.y, size.z)
        const fov = camera.fov * (Math.PI / 180)
        let cameraZ = Math.abs(maxDim / (2 * Math.tan(fov / 2)))

        cameraZ *= 0.8 // Уменьшенный коэффициент для ближнего обзора

        const newCameraPosition = new THREE.Vector3(center.x, center.y, cameraZ)

        if (initial) {
            // Установка начальной позиции камеры для эффекта пролёта
            camera.position.set(center.x, center.y + CAMERA_SETTINGS.INITIAL_DISTANCE, cameraZ + CAMERA_SETTINGS.INITIAL_DISTANCE)

            // Анимация камеры к новой позиции
            gsap.to(camera.position, {
                x: newCameraPosition.x,
                y: newCameraPosition.y,
                z: newCameraPosition.z,
                duration: ANIMATION_SETTINGS.CAMERA_DURATION,
                ease: ANIMATION_SETTINGS.CAMERA_EASE,
            })

            // Анимация цели контроллеров на центр сцены
            gsap.to(controls.target, {
                x: center.x,
                y: center.y,
                z: center.z,
                duration: ANIMATION_SETTINGS.CAMERA_DURATION,
                ease: ANIMATION_SETTINGS.CAMERA_EASE,
                onUpdate: () => {
                    controls.update()
                },
            })
        } else {
            // При смене формы камера будет возвращаться к центру через отдельную функцию
        }

        camera.near = maxDim / 100
        camera.far = maxDim * 100
        camera.updateProjectionMatrix()
    }

    // Функция для плавного возвращения камеры к центру сцены
    const resetCameraToCenter = () => {
        // Вычисление границ всех спрайтов
        const boundingBox = new THREE.Box3()
        sprites.forEach((sprite) => {
            boundingBox.expandByObject(sprite)
        })

        const center = new THREE.Vector3()
        boundingBox.getCenter(center)

        const size = new THREE.Vector3()
        boundingBox.getSize(size)

        // Определение позиции камеры на основе размера сцены и FOV
        const maxDim = Math.max(size.x, size.y, size.z)
        const fov = camera.fov * (Math.PI / 180)
        let cameraZ = Math.abs(maxDim / (2 * Math.tan(fov / 2)))

        cameraZ *= 0.8 // Уменьшенный коэффициент для ближнего обзора

        const newCameraPosition = new THREE.Vector3(center.x, center.y, cameraZ)

        // Плавная анимация камеры к новой позиции
        gsap.to(camera.position, {
            x: newCameraPosition.x,
            y: newCameraPosition.y,
            z: newCameraPosition.z,
            duration: ANIMATION_SETTINGS.RESET_DURATION,
            ease: ANIMATION_SETTINGS.EASE,
        })

        // Плавная анимация цели контроллеров к центру сцены
        gsap.to(controls.target, {
            x: center.x,
            y: center.y,
            z: center.z,
            duration: ANIMATION_SETTINGS.RESET_DURATION,
            ease: ANIMATION_SETTINGS.EASE,
            onUpdate: () => {
                controls.update()
            },
        })
    }

    // Функция для анимации спрайтов к их целевым позициям
    const animateToTargetPositions = () => {
        sprites.forEach((sprite, i) => {
            const target = targetPositions[i]
            if (target) {
                gsap.to(sprite.position, {
                    x: target[0],
                    y: target[1],
                    z: target[2],
                    duration: ANIMATION_SETTINGS.POSITION_DURATION,
                    ease: ANIMATION_SETTINGS.EASE,
                })
            }
        })
    }

    // Цикл анимации
    const animate = () => {
        animationId = requestAnimationFrame(animate)
        controls.update()
        renderer.render(scene, camera)
    }

    // Наблюдатели
    watch(getShape, (newShape) => {
        targetPositions.length = 0
        targetPositions.push(...updateTargetPositions(newShape, sprites, getArtworks()))

        if (newShape === 'random') {
            // Плавно сбросить позиции спрайтов в центр
            sprites.forEach((sprite) => {
                gsap.to(sprite.position, {
                    x: 0,
                    y: 0,
                    z: 0,
                    duration: ANIMATION_SETTINGS.POSITION_DURATION,
                    ease: ANIMATION_SETTINGS.EASE,
                })
            })
            // Затем анимировать к целевым позициям через задержку
            gsap.delayedCall(ANIMATION_SETTINGS.POSITION_DURATION, animateToTargetPositions)
        } else {
            // Для других форм просто анимировать к целевым позициям
            animateToTargetPositions()
        }
        resetCameraToCenter() // Плавно возвращаем камеру к центру
    })

    watch(getArtworks, async () => {
        await createSprites()
        targetPositions.length = 0
        targetPositions.push(...updateTargetPositions(getShape(), sprites, getArtworks()))
        animateToTargetPositions()
        adjustCamera(true) // Перенастройка камеры с анимацией при изменении произведений
    })

    // Хуки жизненного цикла
    onMounted(async () => {
        await initScene()
        animate()
    })

    onUnmounted(() => {
        cancelAnimationFrame(animationId)
        window.removeEventListener('resize', onWindowResize)
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('click', onMouseClick)
        window.removeEventListener('touchstart', onTouchStart)
        window.removeEventListener('touchmove', onTouchMove)
        window.removeEventListener('touchend', onTouchEnd)
        window.removeEventListener('keydown', handleKeyDown)

        sprites.forEach((sprite) => {
            if (sprite.material.map) sprite.material.map.dispose()
            sprite.material.dispose()
            scene.remove(sprite)
        })
        renderer.dispose()
    })

    return {
        sceneContainer,
        tooltip,
        loadingState,
        sprites,
        targetPositions
    }
}