import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;

export const getPlaceholderImage = (id: string) => {
  const image = PlaceHolderImages.find(p => p.id === id);
  if (!image) {
    return { id: 'not-found', url: 'https://picsum.photos/seed/not-found/600/800', alt: 'Placeholder', aiHint: 'placeholder' };
  }
  return { id, url: image.imageUrl, alt: image.description, aiHint: image.imageHint };
}
