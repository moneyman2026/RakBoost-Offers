export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: string;
  images: {
    id: string;
    url: string;
    alt: string;
    aiHint: string;
  }[];
  specs: { name: string; value: string }[];
  affiliateLink: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  image: {
    id: string;
    url: string;
    alt: string;
    aiHint: string;
  };
};

export type Video = {
  id: string;
  title: string;
  embedUrl: string;
};
