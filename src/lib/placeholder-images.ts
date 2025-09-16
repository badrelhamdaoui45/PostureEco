import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// This is now unused on the homepage, but we'll keep it for now.
export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
