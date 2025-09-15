import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/common/StarRating";
import { MapPin, Star, User } from "lucide-react";

interface StoreCardProps {
  store: {
    id: string;
    name: string;
    address: string;
    overallRating: number;
    totalRatings: number;
    userRating?: number;
  };
  onRate?: (storeId: string, rating: number) => void;
  userRole?: 'user' | 'admin' | 'store_owner';
}

export const StoreCard = ({ store, onRate, userRole }: StoreCardProps) => {
  return (
    <Card className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
              {store.name}
            </h3>
            <div className="flex items-start gap-2 mt-1 text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-sm line-clamp-2">{store.address}</p>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="font-medium">
                {store.overallRating.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              {store.totalRatings} reviews
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Overall Rating</span>
            <StarRating rating={store.overallRating} readonly size="sm" />
          </div>

          {store.userRating && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Your Rating</span>
              <div className="flex items-center gap-2">
                <StarRating rating={store.userRating} readonly size="sm" />
                <Badge variant="secondary" className="text-xs">
                  Rated
                </Badge>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      {userRole === 'user' && (
        <CardFooter className="pt-3">
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                {store.userRating ? 'Update Rating' : 'Rate this store'}
              </span>
            </div>
            <StarRating 
              rating={store.userRating || 0}
              onRatingChange={(rating) => onRate?.(store.id, rating)}
              size="sm"
            />
          </div>
        </CardFooter>
      )}

      {userRole === 'admin' && (
        <CardFooter className="pt-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <User className="w-3 h-3" />
            <span>Store ID: {store.id}</span>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};