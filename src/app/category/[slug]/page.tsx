import { products, categories } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} | RakBoost Offers`,
    description: `Browse the best deals in the ${category.name} category.`,
  };
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default function CategoryPage({ params }: { params: { slug:string } }) {
  const category = categories.find((c) => c.slug === params.slug);
  const productsInCategory = products.filter((p) => p.category === params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold tracking-tight">{category.name}</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Showing {productsInCategory.length} products
        </p>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {productsInCategory.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {productsInCategory.length === 0 && (
         <div className="col-span-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-card p-12 text-center">
            <p className="text-lg font-medium text-muted-foreground">No products found in this category yet.</p>
            <Button asChild className="mt-4">
              <Link href="/">Back to Home</Link>
            </Button>
         </div>
      )}
    </div>
  );
}
