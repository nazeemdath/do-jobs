import { useState, useRef, useEffect } from "react";
import { Send, X, Paperclip, Image as ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

interface Message {
  id: string;
  sender: "user" | "admin";
  text: string;
  timestamp: Date;
  attachments?: string[];
}

interface JobChatDialogProps {
  open: boolean;
  onClose: () => void;
  jobTitle: string;
  employerName: string;
}

const JobChatDialog = ({ open, onClose, jobTitle, employerName }: JobChatDialogProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "admin",
      text: `Hi! I'm here to help with any questions about the ${jobTitle} position. How can I assist you?`,
      timestamp: new Date(Date.now() - 3600000)
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: inputValue,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInputValue("");

    // Simulate admin response
    setTimeout(() => {
      const adminResponse: Message = {
        id: (Date.now() + 1).toString(),
        sender: "admin",
        text: "Thank you for your message! I'll get back to you shortly with more details.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, adminResponse]);
    }, 1500);

    toast.success("Message sent!");
  };

  const handleAttachment = () => {
    toast.info("Attachment feature coming soon!");
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg h-[600px] p-0 flex flex-col">
        <DialogHeader className="px-4 py-3 border-b">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-base">{employerName}</DialogTitle>
              <p className="text-xs text-muted-foreground">{jobTitle}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Messages Area */}
        <ScrollArea className="flex-1 px-4 py-3" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${
                  message.sender === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <Avatar className="h-8 w-8">
                  {message.sender === "admin" ? (
                    <>
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {employerName.charAt(0)}
                      </AvatarFallback>
                    </>
                  ) : (
                    <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                      You
                    </AvatarFallback>
                  )}
                </Avatar>
                <div
                  className={`flex flex-col gap-1 max-w-[70%] ${
                    message.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-4 py-2 ${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="border-t p-3">
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 flex-shrink-0"
              onClick={handleAttachment}
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message..."
              className="flex-1"
            />
            <Button
              onClick={handleSend}
              size="icon"
              className="h-10 w-10 flex-shrink-0"
              disabled={!inputValue.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 px-1">
            Typical response time: within 2 hours
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JobChatDialog;
