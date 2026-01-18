import { getImageUrl } from '@/services/cloudinary'

export function useCloudinary() {
    const getCloudinaryUrl = (publicId, options = {}) => {
        return getImageUrl(publicId, {
            secure: true,
            ...options
        })
    }

    return {
        getCloudinaryUrl
    }
}