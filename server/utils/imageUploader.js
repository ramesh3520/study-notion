import cloudinary from "cloudinary"
const cloudinaryV2 = cloudinary.v2

export const uploadImageToCloudinary = async (file, folder, height, quality) => {
  const options = { folder }
  if (height) {
    options.height = height
  }
  if (quality) {
    options.quality = quality
  }
  options.resource_type = "auto"
  console.log("OPTIONS", options)
  return await cloudinaryV2.uploader.upload(file.tempFilePath, options)
}
