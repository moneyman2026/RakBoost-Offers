import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

import type { Product } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RatingStars } from '@/components/rating-stars';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <Link href={`/product/${product.id}`} className="block">
          <div className="aspect-[3/4] overflow-hidden">
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt}
              data-ai-hint={product.images[0].aiHint}
              width={600}
              height={800}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>
        <CardContent className="p-4">
          <h3 className="h-10 text-base font-semibold leading-tight line-clamp-2">
            <Link href={`/product/${product.id}`} className="hover:text-primary">
              {product.name}
            </Link>
          </h3>
          <div className="mt-2 flex items-center gap-2">
            <RatingStars rating={product.rating} />
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <div>
              <span className="text-xl font-bold text-foreground">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="ml-2 text-sm text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            <Button asChild size="sm" variant="ghost" className="h-8 w-8 p-0">
              <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${product.name} in store`}>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
