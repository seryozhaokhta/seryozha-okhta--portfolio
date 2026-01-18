// Функция для получения позиций в сетке золотого сечения
const getGridPositions = (count) => {
    const positions = []
    const goldenRatio = 1.618

    // Размеры сетки
    const gridSize = Math.ceil(Math.sqrt(count))
    const spacing = 8 // Базовое расстояние между элементами

    // Создание сетки точек с использованием золотого сечения
    for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
            if (positions.length >= count) break

            // Расчет позиции с использованием золотого сечения
            let x = (col - gridSize / 2) * spacing
            let y = (row - gridSize / 2) * spacing

            // Применение золотого сечения для более органичного распределения
            const scale = Math.pow(goldenRatio, (row + col) * 0.1)
            x *= scale * 0.8
            y *= scale * 0.8

            // Добавление небольшой случайности для естественности
            x += (Math.random() - 0.5) * spacing * 0.3
            y += (Math.random() - 0.5) * spacing * 0.3

            positions.push([x, y, 0])
        }
    }

    return positions
}

// Функция для получения позиций по годам (линия)
const getPositionsByYear = (artworks) => {
    const positions = []
    const works = artworks.slice() // Копирование массива

    // Сортировка произведений по году
    works.sort((a, b) => a.year - b.year)

    const minSpacing = 5 // Минимальное расстояние между произведениями по оси X
    let currentX = 0

    for (let i = 0; i < works.length; i++) {
        const artwork = works[i]
        let xPos

        if (i === 0) {
            xPos = 0
        } else {
            const prevArtwork = works[i - 1]
            const yearDiff = artwork.year - prevArtwork.year

            if (yearDiff > 0) {
                xPos = currentX + minSpacing + yearDiff * 0.5
            } else {
                xPos = currentX + minSpacing
            }
        }

        positions.push({
            artworkId: artwork.id,
            position: [xPos, 0, 0],
        })

        currentX = xPos
    }

    // Центрирование линии по оси X
    const totalLength = currentX
    const offsetX = totalLength / 2
    positions.forEach((item) => {
        item.position[0] -= offsetX
    })

    return positions
}

export function useShapePositions() {
    const getShapePosition = (shape, i, count, artworks = []) => {
        switch (shape) {
            case 'sphere': {
                const phi = Math.acos(-1 + (2 * i) / count)
                const theta = Math.sqrt(count * Math.PI) * phi
                const radius = 20 // Уменьшенный радиус сферы
                return [
                    Math.cos(theta) * Math.sin(phi) * radius,
                    Math.sin(theta) * Math.sin(phi) * radius,
                    Math.cos(phi) * radius,
                ]
            }
            case 'random': {
                // Генерация позиций внутри сферы радиуса 20
                const maxRadius = 20 // Уменьшенный максимальный радиус для случайного распределения

                // Генерация случайного радиуса с кубическим распределением для большей плотности в центре
                const rand = Math.random()
                const radius = Math.cbrt(rand) * maxRadius

                const theta = Math.random() * 2 * Math.PI
                const phi = Math.acos(2 * Math.random() - 1)

                return [
                    radius * Math.sin(phi) * Math.cos(theta),
                    radius * Math.sin(phi) * Math.sin(theta),
                    radius * Math.cos(phi),
                ]
            }
            case 'line': {
                const positionsByYear = getPositionsByYear(artworks)
                // Создание мапы id произведения к позиции
                const idToPosition = {}
                positionsByYear.forEach((item) => {
                    idToPosition[item.artworkId] = item.position
                })

                // Возвращаем позицию для конкретного индекса через artworks
                if (artworks[i]) {
                    return idToPosition[artworks[i].id] || [0, 0, 0]
                }
                return [0, 0, 0]
            }
            case 'grid': {
                // Использование позиций сетки золотого сечения
                const gridPositions = getGridPositions(count)
                return gridPositions[i] || [0, 0, 0]
            }
            default: {
                // "random" по умолчанию
                const radius = 50 // Максимальный радиус для случайного расположения
                const theta = Math.random() * 2 * Math.PI
                const phi = Math.acos(2 * Math.random() - 1)
                return [
                    radius * Math.sin(phi) * Math.cos(theta),
                    radius * Math.sin(phi) * Math.sin(theta),
                    radius * Math.cos(phi),
                ]
            }
        }
    }

    const updateTargetPositions = (shape, sprites, artworks) => {
        const targetPositions = []

        if (!artworks || !Array.isArray(artworks)) return targetPositions

        if (shape === 'line') {
            const positionsByYear = getPositionsByYear(artworks)
            // Создание мапы id произведения к позиции
            const idToPosition = {}
            positionsByYear.forEach((item) => {
                idToPosition[item.artworkId] = item.position
            })

            // Обновление targetPositions в соответствии с порядком спрайтов
            sprites.forEach((sprite) => {
                const position = idToPosition[sprite.userData.id]
                targetPositions.push(position)
            })
        } else {
            const count = sprites.length
            for (let i = 0; i < count; i++) {
                const target = getShapePosition(shape, i, count, artworks)
                targetPositions.push(target)
            }
        }

        return targetPositions
    }

    return {
        getShapePosition,
        updateTargetPositions,
        getGridPositions,
        getPositionsByYear
    }
}