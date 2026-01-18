import { ref, computed } from 'vue'
import portfolioData from '@/data/portfolio.json'

export function usePortfolio() {
    const portfolio = ref(portfolioData)
    const currentCategory = ref('All')

    const categories = computed(() => {
        const cats = new Set(['All'])
        portfolio.value.portfolio.projects.forEach(project => {
            cats.add(project.category)
        })
        return Array.from(cats)
    })

    const artworks = computed(() => {
        let works = []

        if (currentCategory.value === 'All') {
            works = portfolio.value.portfolio.projects.flatMap(project =>
                project.works.map(work => ({
                    ...work,
                    project: project.title,
                    category: project.category,
                }))
            )
        } else {
            const projects = portfolio.value.portfolio.projects.filter(
                p => p.category === currentCategory.value
            )
            works = projects.flatMap(project =>
                project.works.map(work => ({
                    ...work,
                    project: project.title,
                    category: project.category,
                }))
            )
        }

        return works.sort((a, b) => a.year - b.year)
    })

    const setCategory = (category) => {
        currentCategory.value = category
    }

    return {
        portfolio,
        currentCategory,
        categories,
        artworks,
        setCategory
    }
}