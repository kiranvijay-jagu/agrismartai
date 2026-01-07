import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ChatInterface from "@/components/ChatInterface";
import QuickLinksGrid from "@/components/QuickLinksGrid";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";

const Index = () => {
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: "login" | "register" }>({
    isOpen: false,
    mode: "login",
  });

  const openLogin = () => setAuthModal({ isOpen: true, mode: "login" });
  const openRegister = () => setAuthModal({ isOpen: true, mode: "register" });
  const closeAuth = () => setAuthModal(prev => ({ ...prev, isOpen: false }));
  const switchMode = () => setAuthModal(prev => ({ 
    ...prev, 
    mode: prev.mode === "login" ? "register" : "login" 
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={openLogin} onRegisterClick={openRegister} />
      <HeroSection />
      <ChatInterface />
      <QuickLinksGrid />
      <Footer />
      
      <AuthModal 
        isOpen={authModal.isOpen}
        onClose={closeAuth}
        mode={authModal.mode}
        onSwitchMode={switchMode}
      />
    </div>
  );
};

export default Index;
