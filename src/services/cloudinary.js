import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.VUE_APP_CLOUDINARY_NAME,
    api_key: process.env.VUE_APP_CLOUDINARY_API_KEY,
    api_secret: process.env.VUE_APP_CLOUDINARY_API_SECRET,
});

export const getImageUrl = (publicId, options = {}) => {
    return cloudinary.url(publicId, {
        secure: true,
        ...options,
    });
};

export default cloudinary;

