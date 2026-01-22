export const getCurrentThemeName = () =>
  document.documentElement.dataset.theme || 'dark'

export const watchThemeChange = (callback) => {
  const observer = new MutationObserver(() => callback())
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  return () => observer.disconnect()
}
