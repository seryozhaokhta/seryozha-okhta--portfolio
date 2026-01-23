import { computed } from 'vue'
import cvAssetsData from '@/data/cvAssets.json'

export function useCvAssets() {
  const assets = cvAssetsData.cvAssets

  // Генерация URL для фото профиля
  const profilePhotoUrl = computed(() => {
    return assets.profilePhoto?.url
  })

  // Генерация URL для designer ассетов
  const getDesignerAssetUrl = (assetKey) => {
    return assets.designer[assetKey]?.url || null
  }

  const getDesignerPlaceholderUrl = (assetKey) => {
    return assets.designer[assetKey]?.placeholder || null
  }

  // Генерация URL для developer ассетов
  const getDeveloperAssetUrl = (assetKey) => {
    return assets.developer[assetKey]?.url || null
  }

  const getDeveloperPlaceholderUrl = (assetKey) => {
    return assets.developer[assetKey]?.placeholder || null
  }

  return {
    profilePhotoUrl,
    getDesignerAssetUrl,
    getDesignerPlaceholderUrl,
    getDeveloperAssetUrl,
    getDeveloperPlaceholderUrl
  }
}
