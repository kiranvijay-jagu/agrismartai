import { useState, useRef } from "react";
import { Send, Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import ChatMessage from "./ChatMessage";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  teluguSummary?: string;
  source?: {
    name: string;
    url: string;
  };
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content: "Welcome to Agri-Smart AI! I'm your digital farming assistant. Ask me anything about crops, weather, market prices, or government schemes. You can type in Telugu or English.",
      isUser: false,
      teluguSummary: "అగ్రి-స్మార్ట్ AIకి స్వాగతం! నేను మీ డిజిటల్ వ్యవసాయ సహాయకుడిని. పంటలు, వాతావరణం, మార్కెట్ ధరలు లేదా ప్రభుత్వ పథకాల గురించి నన్ను అడగండి.",
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      chatContainerRef.current?.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }, 100);
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      isUser: true,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);
    scrollToBottom();

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: "Based on your query about rice cultivation, here are the best practices for the current season. Ensure proper water management and apply fertilizers as recommended. The ideal time for transplanting is during the monsoon months.",
        isUser: false,
        teluguSummary: "వరి సాగు గురించి మీ ప్రశ్నకు సమాధానం: ప్రస్తుత సీజన్‌కు ఉత్తమ పద్ధతులు ఇవి. సరైన నీటి నిర్వహణ మరియు సిఫార్సు చేసిన ఎరువులు వాడండి. రుతుపవనాల నెలల్లో మార్పిడి చేయడం ఉత్తమం.",
        source: {
          name: "Vikaspedia - Farming Portal",
          url: "https://vikaspedia.in/agriculture",
        }
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      scrollToBottom();
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Voice recording logic would go here
    if (!isRecording) {
      // Start recording simulation
      setTimeout(() => {
        setInputValue("నా వరి పంట కోసం ఉత్తమ ఎరువు ఏది?");
        setIsRecording(false);
      }, 2000);
    }
  };

  return (
    <section id="chat-section" className="bg-muted py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Chat Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Ask Your Farming Question
            </h2>
            <p className="text-muted-foreground">
              మీ వ్యవసాయ ప్రశ్నను అడగండి
            </p>
          </div>

          {/* Chat Container */}
          <div className="bg-card rounded-2xl shadow-elevated overflow-hidden border border-border">
            {/* Messages Area */}
            <div 
              ref={chatContainerRef}
              className="h-[400px] md:h-[500px] overflow-y-auto p-4 md:p-6 space-y-2"
            >
              {messages.map(message => (
                <ChatMessage key={message.id} {...message} />
              ))}
              {isLoading && <ChatMessage content="" isUser={false} isLoading />}
            </div>

            {/* Input Area */}
            <div className="border-t border-border p-4 bg-background">
              <div className="flex items-center gap-2">
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask a question in Telugu or English... (తెలుగులో అడగండి)"
                    className="w-full h-12 md:h-14 px-4 pr-12 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-nature/30 focus:border-nature text-base"
                  />
                </div>

                {/* Mic Button */}
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={toggleRecording}
                  className={`h-12 w-12 md:h-14 md:w-14 rounded-xl border-2 transition-all relative ${
                    isRecording 
                      ? "bg-destructive border-destructive text-destructive-foreground" 
                      : "border-nature/30 text-nature hover:bg-nature-pale hover:border-nature"
                  }`}
                >
                  {isRecording && (
                    <span className="absolute inset-0 rounded-xl bg-destructive animate-pulse-ring" />
                  )}
                  {isRecording ? (
                    <MicOff className="w-5 h-5 relative z-10" />
                  ) : (
                    <Mic className="w-5 h-5 relative z-10" />
                  )}
                </Button>

                {/* Send Button */}
                <Button
                  type="button"
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="h-12 w-12 md:h-14 md:w-14 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatInterface;
