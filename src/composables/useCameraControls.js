import { ref } from 'vue'
import { gsap } from 'gsap'
import { ANIMATION_SETTINGS } from '@/constants/three'

export function useCameraControls() {
    const cameraState = ref({
        isZoomed: false,
        targetSpriteId: null,
        savedPosition: null,
        savedTarget: null,
        savedControls: {
            enableDamping: null,
            dampingFactor: null,
            minDistance: null,
            maxDistance: null
        }
    })

    let camera = null
    let controls = null

    const setCameraControls = (cam, ctrl) => {
        camera = cam
        controls = ctrl
    }

    const saveCameraState = () => {
        if (!camera || !controls) return

        cameraState.value.savedPosition = camera.position.clone()
        cameraState.value.savedTarget = controls.target.clone()
        cameraState.value.savedControls.enableDamping = controls.enableDamping
        cameraState.value.savedControls.dampingFactor = controls.dampingFactor
        cameraState.value.savedControls.minDistance = controls.minDistance
        cameraState.value.savedControls.maxDistance = controls.maxDistance
    }

    const calculateCameraPosition = (sprite) => {
        const spritePosition = sprite.position.clone()
        const currentCameraPosition = camera.position.clone()

        const distance = 3

        const directionToCamera = currentCameraPosition.clone().sub(spritePosition).normalize()

        if (Math.abs(directionToCamera.y) > 0.8) {
            directionToCamera.y = Math.sign(directionToCamera.y) * 0.3
            directionToCamera.normalize()
        }

        const cameraPosition = spritePosition.clone().add(
            directionToCamera.multiplyScalar(distance)
        )

        cameraPosition.y += 0.8

        return {
            cameraPosition,
            targetPosition: spritePosition
        }
    }

    const zoomToArtwork = (sprite) => {
        if (!camera || !controls) return

        if (cameraState.value.isZoomed && cameraState.value.targetSpriteId === sprite.userData.id) {
            resetCamera()
            return
        }

        if (!cameraState.value.isZoomed) {
            saveCameraState()
        }

        cameraState.value.isZoomed = true
        cameraState.value.targetSpriteId = sprite.userData.id

        const { cameraPosition, targetPosition } = calculateCameraPosition(sprite)

        gsap.to(camera.position, {
            x: cameraPosition.x,
            y: cameraPosition.y,
            z: cameraPosition.z,
            duration: ANIMATION_SETTINGS.CAMERA_DURATION,
            ease: 'power2.inOut',
            onUpdate: () => controls.update()
        })

        gsap.to(controls.target, {
            x: targetPosition.x,
            y: targetPosition.y,
            z: targetPosition.z,
            duration: ANIMATION_SETTINGS.CAMERA_DURATION,
            ease: 'power2.inOut',
            onUpdate: () => controls.update()
        })
    }

    const resetCamera = () => {
        if (!cameraState.value.isZoomed) return

        cameraState.value.isZoomed = false
        cameraState.value.targetSpriteId = null

        if (cameraState.value.savedPosition && cameraState.value.savedTarget) {
            gsap.to(camera.position, {
                x: cameraState.value.savedPosition.x,
                y: cameraState.value.savedPosition.y,
                z: cameraState.value.savedPosition.z,
                duration: ANIMATION_SETTINGS.RESET_DURATION,
                ease: 'power2.out',
                onUpdate: () => controls.update()
            })

            gsap.to(controls.target, {
                x: cameraState.value.savedTarget.x,
                y: cameraState.value.savedTarget.y,
                z: cameraState.value.savedTarget.z,
                duration: ANIMATION_SETTINGS.RESET_DURATION,
                ease: 'power2.out',
                onUpdate: () => controls.update(),
                onComplete: () => {
                    // Восстановить настройки контроллов
                    if (controls && cameraState.value.savedControls.enableDamping !== null) {
                        controls.enableDamping = cameraState.value.savedControls.enableDamping
                        controls.dampingFactor = cameraState.value.savedControls.dampingFactor
                        controls.minDistance = cameraState.value.savedControls.minDistance
                        controls.maxDistance = cameraState.value.savedControls.maxDistance
                    }
                }
            })
        }
    }

    const handleDoubleClick = (sprite) => {
        zoomToArtwork(sprite)
    }

    return {
        cameraState,
        zoomToArtwork,
        resetCamera,
        handleDoubleClick,
        setCameraControls
    }
}