'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Gift, BarChart } from 'lucide-react';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from '@/components/product-card';
import { products, categories, videos } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const MotionLink = motion(Link);

export default function Home() {
  const heroImage = getPlaceholderImage('hero-banner');
  const featuredProducts = products.slice(0, 4);

  const benefitCards = [
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Daily Updated Prices',
      description: 'We constantly scan for the best prices to ensure you get top value.',
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: 'Expert Curation',
      description: 'Our selections are hand-picked based on quality, reviews, and value.',
    },
    {
      icon: <Gift className="h-8 w-8 text-primary" />,
      title: 'Exclusive Deals',
      description: 'Access deals and discounts you won\'t find anywhere else.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] w-full">
        <Image
          src={heroImage.url}
          alt={heroImage.alt}
          data-ai-hint={heroImage.aiHint}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl font-bold tracking-tight md:text-6xl"
          >
            Best Offers and Deals Updated Daily
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-4 max-w-2xl text-lg text-primary-foreground/80"
          >
            Discover selected products with the best prices.
          </motion.p>
          <MotionLink
            href="#featured-products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8"
          >
            <Button size="lg" variant="default">
              See Deals Now <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </MotionLink>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="featured-products" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight">Featured Deals</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight">Browse by Category</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/category/${category.slug}`} className="group block">
                <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={category.image.url}
                      alt={category.image.alt}
                      data-ai-hint={category.image.aiHint}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-center font-semibold text-foreground">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Why Buy Here Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight">Why Choose Us?</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {benefitCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center">
                  <CardContent className="p-6">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      {card.icon}
                    </div>
                    <h3 className="mt-6 text-xl font-semibold">{card.title}</h3>
                    <p className="mt-2 text-muted-foreground">{card.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="bg-secondary/50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight">Product Insights</h2>
          <div className="relative mt-8">
            <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {videos.map((video) => (
                  <CarouselItem key={video.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="overflow-hidden">
                        <div className="aspect-video">
                          <iframe
                            className="h-full w-full"
                            src={video.embedUrl}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold line-clamp-2">{video.title}</h3>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4" />
              <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4" />
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  );
}
