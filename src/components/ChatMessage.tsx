import { Globe, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SourceInfo {
  name: string;
  url: string;
  logo?: string;
}

interface ChatMessageProps {
  content: string;
  isUser: boolean;
  teluguSummary?: string;
  source?: SourceInfo;
  isLoading?: boolean;
}

const ChatMessage = ({ content, isUser, teluguSummary, source, isLoading }: ChatMessageProps) => {
  if (isLoading) {
    return (
      <div className="flex justify-start mb-4 animate-fade-in">
        <div className="max-w-[85%] md:max-w-[75%]">
          <div className="bg-card rounded-2xl rounded-tl-md p-4 shadow-soft border border-border">
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-nature animate-typing-1" />
                <span className="w-2 h-2 rounded-full bg-nature animate-typing-2" />
                <span className="w-2 h-2 rounded-full bg-nature animate-typing-3" />
              </div>
              <span className="text-sm">Summarizing... / సంగ్రహిస్తోంది...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isUser) {
    return (
      <div className="flex justify-end mb-4 animate-fade-in">
        <div className="max-w-[85%] md:max-w-[75%]">
          <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-md p-4 shadow-soft">
            <p className="text-base leading-relaxed">{content}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start mb-4 animate-fade-in">
      <div className="max-w-[85%] md:max-w-[75%] space-y-3">
        {/* Main Response */}
        <div className="bg-card rounded-2xl rounded-tl-md p-4 shadow-soft border border-border">
          <p className="text-base leading-relaxed text-foreground">{content}</p>
        </div>

        {/* Telugu Summary */}
        {teluguSummary && (
          <div className="bg-nature-pale rounded-xl p-4 border border-nature/20">
            <p className="text-sm font-medium text-nature mb-1">తెలుగు సారాంశం:</p>
            <p className="text-base leading-relaxed text-foreground">{teluguSummary}</p>
          </div>
        )}

        {/* Source Verification Card */}
        {source && (
          <div className="bg-cream rounded-xl p-4 border border-golden/30">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-4 h-4 text-nature" />
              <span className="text-sm font-medium text-muted-foreground">Source Verified / మూలం ధృవీకరించబడింది</span>
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-card border border-border">
                <Globe className="w-5 h-5 text-nature" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{source.name}</p>
                <p className="text-xs text-muted-foreground truncate max-w-[200px]">{source.url}</p>
              </div>
            </div>

            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl h-12"
              onClick={() => window.open(source.url, "_blank")}
            >
              <span className="flex items-center gap-2">
                Open Best Website / వెబ్‌సైట్‌ను తెరవండి
                <ExternalLink className="w-4 h-4" />
              </span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
