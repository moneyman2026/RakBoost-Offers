import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products, products as allProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { RatingStars } from '@/components/rating-stars';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ProductCard } from '@/components/product-card';
import { ExternalLink } from 'lucide-react';
import type { Metadata } from 'next';
import { motion } from 'framer-motion';

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} | RakBoost Offers`,
    description: product.description,
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-16">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((image) => (
                <CarouselItem key={image.id}>
                  <div className="aspect-square overflow-hidden rounded-lg border bg-card">
                    <Image
                      src={image.url}
                      alt={image.alt}
                      data-ai-hint={image.aiHint}
                      width={800}
                      height={800}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2">
            <RatingStars rating={product.rating} />
            <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold text-foreground">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="ml-3 text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <p className="mt-6 text-base text-muted-foreground">{product.description}</p>
          <div className="mt-8">
            <Button asChild size="lg" className="w-full md:w-auto">
              <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
                Buy Now
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="mt-10">
            <h3 className="text-lg font-semibold">Specifications</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {product.specs.map((spec) => (
                <li key={spec.name} className="flex justify-between">
                  <span className="font-medium text-foreground">{spec.name}</span>
                  <span>{spec.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-16 md:mt-24">
          <h2 className="text-2xl font-bold tracking-tight">Related Products</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
