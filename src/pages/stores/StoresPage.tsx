import { useState, useMemo } from "react";
import { StoreCard } from "@/components/stores/StoreCard";
import { StoreFilters } from "@/components/stores/StoreFilters";
import { Navigation } from "@/components/layout/Navigation";
import { useToast } from "@/hooks/use-toast";

// Mock data - replace with actual data from your backend
const mockStores = [
  {
    id: "1",
    name: "Tech Galaxy Electronics Store",
    address: "123 Innovation Drive, Tech District, Silicon Valley, CA 94025",
    overallRating: 4.5,
    totalRatings: 128,
    userRating: 5
  },
  {
    id: "2", 
    name: "Fresh Market Grocery Store",
    address: "456 Green Avenue, Downtown Market District, Seattle, WA 98101",
    overallRating: 4.2,
    totalRatings: 95,
    userRating: 4
  },
  {
    id: "3",
    name: "Urban Fashion Boutique",
    address: "789 Style Street, Fashion Quarter, New York, NY 10001",
    overallRating: 4.8,
    totalRatings: 203,
  },
  {
    id: "4",
    name: "Artisan Coffee House & Roastery",
    address: "321 Brew Boulevard, Coffee District, Portland, OR 97205",
    overallRating: 4.6,
    totalRatings: 87,
    userRating: 3
  },
  {
    id: "5",
    name: "Home & Garden Supply Center",
    address: "654 Garden Lane, Residential Area, Austin, TX 78701",
    overallRating: 4.0,
    totalRatings: 156,
  }
];

// Mock user - replace with actual auth context
const mockUser = {
  name: "John Doe",
  role: "user" as const
};

export const StoresPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const { toast } = useToast();

  const filteredAndSortedStores = useMemo(() => {
    let filtered = mockStores.filter(store => 
      store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.address.toLowerCase().includes(searchTerm.toLowerCase())
    );

    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'address':
          aValue = a.address.toLowerCase();
          bValue = b.address.toLowerCase();
          break;
        case 'rating':
          aValue = a.overallRating;
          bValue = b.overallRating;
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [searchTerm, sortBy, sortOrder]);

  const handleRate = (storeId: string, rating: number) => {
    // TODO: Replace with actual API call to submit rating
    toast({
      title: "Rating submitted!",
      description: `You rated this store ${rating} star${rating !== 1 ? 's' : ''}`,
    });
  };

  const handleLogout = () => {
    // TODO: Replace with actual logout logic
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation user={mockUser} onLogout={handleLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Store Directory</h1>
          <p className="text-muted-foreground">
            Discover and rate local stores in your area
          </p>
        </div>

        <div className="space-y-6">
          <StoreFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
            sortOrder={sortOrder}
            onSortOrderChange={setSortOrder}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedStores.length > 0 ? (
              filteredAndSortedStores.map((store) => (
                <StoreCard
                  key={store.id}
                  store={store}
                  onRate={handleRate}
                  userRole={mockUser.role}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-muted-foreground">
                  <p className="text-lg mb-2">No stores found</p>
                  <p>Try adjusting your search criteria</p>
                </div>
              </div>
            )}
          </div>

          {filteredAndSortedStores.length > 0 && (
            <div className="text-center text-sm text-muted-foreground">
              Showing {filteredAndSortedStores.length} of {mockStores.length} stores
            </div>
          )}
        </div>
      </div>
    </div>
  );
};