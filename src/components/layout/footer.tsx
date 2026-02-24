import Link from 'next/link';
import { categories } from '@/lib/data';
import { Logo } from '@/components/icons';
import { GeoDisplay } from '@/components/geo-display';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Your hub for the best-curated deals and product recommendations.
            </p>
          </div>
          <div className="col-span-1 md:col-start-3">
            <h3 className="font-semibold text-foreground">Categories</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/category/${category.slug}`} className="text-muted-foreground hover:text-primary">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-1">
            <h3 className="font-semibold text-foreground">Legal</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-muted-foreground hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8">
          <div className="flex flex-col-reverse items-center justify-between gap-4 md:flex-row">
            <div className="text-center text-sm text-muted-foreground md:text-left">
              <p>&copy; {currentYear} RakBoost Offers. All Rights Reserved.</p>
              <p className="mt-1">
                This site contains affiliate links. Purchases via our links may generate a commission for us, at no additional cost to you.
              </p>
            </div>
            <GeoDisplay />
          </div>
        </div>
      </div>
    </footer>
  );
}
