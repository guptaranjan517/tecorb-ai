import { useState } from "react";
import { Badge } from "components/ui/badge";
import { Button } from "components/ui/button";
import { Card, CardContent } from "components/ui/card";
import { ShoppingCart, Star, ImageOff } from "lucide-react";
import { RecommendationData } from "./EcommerceRecommendationEngine";
import { Skeleton } from "components/ui/skeleton";

const RecommendationCard = ({ product }: { product: RecommendationData }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const imageArray = product.image_url.split("|").map((url) => url.trim());

  return (
    <Card key={product.name} className="border border-gray-200">
      <div className="aspect-square overflow-hidden rounded-t-lg relative group">
        {product.image_url ? (
          <>
            <img
              src={imageArray[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              loading="lazy"
            />
            {!imageLoaded && !imageError && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <Skeleton className="w-full h-full" />
              </div>
            )}
            {imageError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 text-gray-400">
                <ImageOff className="h-12 w-12 mb-2" />
                <span className="text-sm">Image not available</span>
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
            <ImageOff className="h-12 w-12" />
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-sm mb-2">{product.name}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm ml-1">
              {product.rating.toFixed(1)}({product.review_count})
            </span>
            <span className="text-sm ml-1">{product.score} Match</span>
          </div>
          <Button size="sm" variant="outline">
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecommendationCard;
