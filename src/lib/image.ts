export const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024
export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const
export const ACCEPTED_IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'] as const

export class ImageValidationError extends Error {
  constructor(public readonly kind: 'invalid-image' | 'file-too-large' | 'corrupt-image') {
    super(kind)
  }
}

const hasAcceptedExtension = (file: File): boolean => {
  const extension = file.name.split('.').pop()?.toLowerCase()
  return Boolean(
    extension &&
      ACCEPTED_IMAGE_EXTENSIONS.includes(
        extension as (typeof ACCEPTED_IMAGE_EXTENSIONS)[number],
      ),
  )
}

const decodeImage = (url: string): Promise<void> =>
  new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve()
    image.onerror = () => reject(new ImageValidationError('corrupt-image'))
    image.src = url
  })

export const validateAndPrepareImage = async (
  file: File,
): Promise<{ file: File; previewUrl: string }> => {
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new ImageValidationError('file-too-large')
  }

  if (!ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number]) || !hasAcceptedExtension(file)) {
    throw new ImageValidationError('invalid-image')
  }

  const previewUrl = URL.createObjectURL(file)
  try {
    await decodeImage(previewUrl)
    return { file, previewUrl }
  } catch (error) {
    URL.revokeObjectURL(previewUrl)
    throw error
  }
}
