import { Zap } from 'lucide-react';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2" {...props}>
      <Zap className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold tracking-tight text-foreground">
        RakBoost Offers
      </span>
    </div>
  );
}
