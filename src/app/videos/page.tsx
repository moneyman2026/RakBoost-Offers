import { videos } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

export const metadata = {
  title: 'Videos | RakBoost Offers',
  description: 'Watch product reviews, unboxings, and guides.',
};

export default function VideosPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold tracking-tight">Product Insights & Reviews</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Watch our curated selection of video reviews and unboxings.
        </p>
      </motion.div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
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
          </motion.div>
        ))}
      </div>
    </div>
  );
}
