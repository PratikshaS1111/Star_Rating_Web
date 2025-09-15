import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Store, 
  User, 
  BarChart3, 
  LogOut, 
  Menu,
  Star
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface NavigationProps {
  user?: {
    name: string;
    role: 'user' | 'admin' | 'store_owner';
  };
  onLogout?: () => void;
}

export const Navigation = ({ user, onLogout }: NavigationProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const NavItems = () => (
    <>
      <Link 
        to="/stores" 
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
          isActive('/stores') 
            ? 'bg-primary text-primary-foreground' 
            : 'hover:bg-secondary'
        }`}
      >
        <Store className="w-4 h-4" />
        Stores
      </Link>

      {user?.role === 'admin' && (
        <Link 
          to="/admin" 
          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
            isActive('/admin') 
              ? 'bg-primary text-primary-foreground' 
              : 'hover:bg-secondary'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Admin Dashboard
        </Link>
      )}

      {user?.role === 'store_owner' && (
        <Link 
          to="/store-dashboard" 
          className={`flex items-center gap-2 px-3 py-2 rounded-colors ${
            isActive('/store-dashboard') 
              ? 'bg-primary text-primary-foreground' 
              : 'hover:bg-secondary'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          My Store
        </Link>
      )}

      <Link 
        to="/profile" 
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
          isActive('/profile') 
            ? 'bg-primary text-primary-foreground' 
            : 'hover:bg-secondary'
        }`}
      >
        <User className="w-4 h-4" />
        Profile
      </Link>
    </>
  );

  return (
    <nav className="bg-card border-b shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            StoreRate
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <NavItems />
                <div className="flex items-center gap-3 ml-4 pl-4 border-l">
                  <span className="text-sm text-muted-foreground">
                    Welcome, {user.name}
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={onLogout}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/login')}
                >
                  Login
                </Button>
                <Button 
                  onClick={() => navigate('/register')}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            {user ? (
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="flex flex-col gap-4 mt-8">
                    <div className="text-sm text-muted-foreground mb-4">
                      Welcome, {user.name}
                    </div>
                    <NavItems />
                    <Button 
                      variant="ghost" 
                      onClick={onLogout}
                      className="justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            ) : (
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate('/login')}
                >
                  Login
                </Button>
                <Button 
                  size="sm"
                  onClick={() => navigate('/register')}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};