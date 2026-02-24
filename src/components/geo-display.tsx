'use client';

import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';

export function GeoDisplay() {
  const [country, setCountry] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.country_name) {
          setCountry(data.country_name);
        }
      })
      .catch(() => {
        // Silently fail if the API call doesn't work
      });
  }, []);

  if (!country) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Globe className="h-4 w-4" />
      <span>Viewing from {country}. Prices and availability may vary.</span>
    </div>
  );
}
