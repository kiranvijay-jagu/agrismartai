import { Sprout, ChevronDown } from "lucide-react";
import heroFieldImage from "@/assets/hero-field.jpg";

const HeroSection = () => {
  const scrollToChat = () => {
    document.getElementById("chat-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroFieldImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary-foreground/20 backdrop-blur-md animate-float">
              <Sprout className="w-10 h-10 text-primary-foreground" />
            </div>
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 leading-tight">
            Agri-Smart AI
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 font-medium mb-2">
            Your Digital Farming Partner
          </p>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8">
            మీ డిజిటల్ వ్యవసాయ భాగస్వామి
          </p>
          
          <p className="text-base md:text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-10">
            Get expert farming advice in Telugu and English. Ask about crops, weather, 
            market prices, and government schemes.
          </p>
          
          <button 
            onClick={scrollToChat}
            className="flex flex-col items-center gap-2 mx-auto text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer"
          >
            <span className="text-sm">Start Chatting</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
