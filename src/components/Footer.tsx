import { Sprout } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary-foreground/20">
              <Sprout className="w-4 h-4 text-secondary-foreground" />
            </div>
            <span className="font-semibold text-secondary-foreground">
              Agri-Smart AI
            </span>
          </div>
          
          <p className="text-secondary-foreground/80 text-sm text-center">
            Empowering Indian Farmers with AI Technology
          </p>
          
          <p className="text-secondary-foreground/60 text-sm">
            © 2025 Agri-Smart AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
