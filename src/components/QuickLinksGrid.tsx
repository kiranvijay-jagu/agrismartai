import { Shield, Cloud, TrendingUp, FileText } from "lucide-react";

interface QuickLink {
  icon: React.ReactNode;
  title: string;
  teluguTitle: string;
  description: string;
  color: string;
}

const quickLinks: QuickLink[] = [
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Crop Protection",
    teluguTitle: "పంట రక్షణ",
    description: "Pest control & disease management",
    color: "nature",
  },
  {
    icon: <Cloud className="w-8 h-8" />,
    title: "Weather Updates",
    teluguTitle: "వాతావరణ నవీకరణలు",
    description: "Real-time weather forecasts",
    color: "blue",
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Market Prices",
    teluguTitle: "మార్కెట్ ధరలు",
    description: "Current crop prices & trends",
    color: "golden",
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Government Schemes",
    teluguTitle: "ప్రభుత్వ పథకాలు",
    description: "Subsidies & farmer benefits",
    color: "earthy",
  },
];

const QuickLinksGrid = () => {
  const getColorClasses = (color: string) => {
    switch (color) {
      case "nature":
        return "bg-nature-pale text-nature hover:bg-nature hover:text-primary-foreground";
      case "blue":
        return "bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground";
      case "golden":
        return "bg-cream text-earthy hover:bg-golden hover:text-foreground";
      case "earthy":
        return "bg-secondary/10 text-secondary hover:bg-secondary hover:text-secondary-foreground";
      default:
        return "bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground";
    }
  };

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Quick Access Topics
          </h2>
          <p className="text-muted-foreground">
            త్వరిత యాక్సెస్ అంశాలు
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {quickLinks.map((link, index) => (
            <button
              key={index}
              className={`group p-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-soft hover:shadow-elevated ${getColorClasses(link.color)}`}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="transition-transform group-hover:scale-110">
                  {link.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-base md:text-lg mb-1">
                    {link.title}
                  </h3>
                  <p className="text-sm opacity-80 mb-2">
                    {link.teluguTitle}
                  </p>
                  <p className="text-xs opacity-70 hidden md:block">
                    {link.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinksGrid;
