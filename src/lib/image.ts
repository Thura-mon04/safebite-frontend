export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png"] as const;
export const ACCEPTED_IMAGE_EXTENSIONS = ["jpg", "jpeg", "png"] as const;

export class ImageValidationError extends Error {
  constructor(public readonly kind: "invalid-image" | "corrupt-image") {
    super(kind);
  }
}

const hasAcceptedExtension = (file: File): boolean => {
  const extension = file.name.split(".").pop()?.toLowerCase();
  return Boolean(
    extension &&
    ACCEPTED_IMAGE_EXTENSIONS.includes(extension as (typeof ACCEPTED_IMAGE_EXTENSIONS)[number]),
  );
};

const decodeImage = (url: string): Promise<void> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => reject(new ImageValidationError("corrupt-image"));
    image.src = url;
  });

export const validateAndPrepareImage = async (
  file: File,
): Promise<{ file: File; previewUrl: string }> => {
  if (
    !ACCEPTED_IMAGE_TYPES.includes(file.type as "image/jpeg" | "image/png") ||
    !hasAcceptedExtension(file)
  ) {
    throw new ImageValidationError("invalid-image");
  }

  const previewUrl = URL.createObjectURL(file);
  try {
    await decodeImage(previewUrl);
    return { file, previewUrl };
  } catch (error) {
    URL.revokeObjectURL(previewUrl);
    throw error;
  }
};
