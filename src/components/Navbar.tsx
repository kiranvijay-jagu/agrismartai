import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

const Navbar = ({ onLoginClick, onRegisterClick }: NavbarProps) => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm">
            <Sprout className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-primary-foreground">
            Agri-Smart AI
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            className="text-primary-foreground hover:bg-primary-foreground/10"
            onClick={onLoginClick}
          >
            Login
          </Button>
          <Button 
            variant="outline"
            className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary backdrop-blur-sm"
            onClick={onRegisterClick}
          >
            Register
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
