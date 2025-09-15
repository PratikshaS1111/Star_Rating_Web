import { Navigation } from "@/components/layout/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Star, 
  TrendingUp,
  Users,
  MessageSquare,
  User
} from "lucide-react";
import { StarRating } from "@/components/common/StarRating";

// Mock data for store owner
const mockStoreData = {
  storeName: "Tech Galaxy Electronics",
  averageRating: 4.5,
  totalRatings: 128,
  recentRatings: [
    {
      id: "1",
      userName: "John Smith",
      userEmail: "john.smith@email.com",
      rating: 5,
      comment: "Excellent service and great product selection!",
      date: "2024-01-15"
    },
    {
      id: "2", 
      userName: "Sarah Johnson",
      userEmail: "sarah.j@email.com",
      rating: 4,
      comment: "Good store, helpful staff. Prices could be better.",
      date: "2024-01-14"
    },
    {
      id: "3",
      userName: "Mike Davis",
      userEmail: "mike.davis@email.com", 
      rating: 5,
      comment: "Amazing customer service! Will definitely come back.",
      date: "2024-01-13"
    },
    {
      id: "4",
      userName: "Emily Chen",
      userEmail: "emily.chen@email.com",
      rating: 3,
      comment: "Average experience. Could improve wait times.",
      date: "2024-01-12"
    },
    {
      id: "5",
      userName: "David Wilson", 
      userEmail: "d.wilson@email.com",
      rating: 4,
      comment: "Great product quality. Store layout is well organized.",
      date: "2024-01-11"
    }
  ]
};

const mockUser = {
  name: "Store Owner",
  role: "store_owner" as const
};

export const StoreDashboard = () => {
  const ratingDistribution = [
    { stars: 5, count: 64, percentage: 50 },
    { stars: 4, count: 38, percentage: 30 },
    { stars: 3, count: 19, percentage: 15 },
    { stars: 2, count: 4, percentage: 3 },
    { stars: 1, count: 3, percentage: 2 }
  ];

  const handleLogout = () => {
    // TODO: Replace with actual logout logic
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={mockUser} onLogout={handleLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{mockStoreData.storeName}</h1>
          <p className="text-muted-foreground">
            Store performance dashboard and customer feedback
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="text-2xl font-bold">{mockStoreData.averageRating.toFixed(1)}</div>
                <StarRating rating={mockStoreData.averageRating} readonly size="sm" />
              </div>
              <p className="text-xs text-muted-foreground">
                Based on {mockStoreData.totalRatings} reviews
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStoreData.totalRatings}</div>
              <p className="text-xs text-muted-foreground">
                +12 this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
              <TrendingUp className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">90%</div>
              <p className="text-xs text-muted-foreground">
                4+ star ratings
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Rating Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Rating Distribution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {ratingDistribution.map((item) => (
                <div key={item.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-12">
                    <span className="text-sm">{item.stars}</span>
                    <Star className="w-3 h-3 fill-accent text-accent" />
                  </div>
                  <div className="flex-1 bg-secondary rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <div className="text-sm text-muted-foreground w-8">
                    {item.count}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Ratings */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Customer Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Comment</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockStoreData.recentRatings.map((rating) => (
                    <TableRow key={rating.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">{rating.userName}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {rating.userEmail}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <StarRating rating={rating.rating} readonly size="sm" />
                          <Badge 
                            variant={
                              rating.rating >= 4 ? "default" :
                              rating.rating >= 3 ? "secondary" : "destructive"
                            }
                          >
                            {rating.rating}/5
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm max-w-xs truncate" title={rating.comment}>
                          {rating.comment}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-foreground">
                          {new Date(rating.date).toLocaleDateString()}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};