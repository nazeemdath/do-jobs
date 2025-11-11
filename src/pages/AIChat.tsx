import { useState } from "react";
import { Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockChatMessages } from "@/lib/mockData";

export default function AIChat() {
  const [messages, setMessages] = useState(mockChatMessages);
  const [inputMessage, setInputMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: `c${messages.length + 1}`,
      sender: "user" as const,
      message: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages([...messages, newMessage]);
    setInputMessage("");

    // Simulate smart AI responses
    setTimeout(() => {
      const responses = [
        "I can help with that! Would you like me to show you today's schedule?",
        "Let me check the attendance records for you.",
        "I've found the information you requested. Here's what I can tell you:",
        "Great question! I can assist you with managing DOER assignments.",
      ];
      const aiResponse = {
        id: `c${messages.length + 2}`,
        sender: "ai" as const,
        message: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const getInitials = (name?: string) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">AI Assistant</h1>
        <p className="text-muted-foreground">Chat with DOER and get AI-powered support</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 flex flex-col h-[600px]">
          <CardHeader className="border-b border-border">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle>AI Chat Assistant</CardTitle>
                <p className="text-sm text-muted-foreground">Always here to help</p>
              </div>
            </div>
          </CardHeader>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.sender === "user" ? "justify-end" : ""}`}
                >
                  {msg.sender !== "user" && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback
                        className={
                          msg.sender === "ai"
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary"
                        }
                      >
                        {msg.sender === "ai" ? <Bot className="h-4 w-4" /> : getInitials(msg.staffName)}
                      </AvatarFallback>
                    </Avatar>
                  )}

                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      msg.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {msg.staffName && (
                      <p className="mb-1 text-xs font-semibold">{msg.staffName}</p>
                    )}
                    <p className="text-sm">{msg.message}</p>
                    <p
                      className={`mt-1 text-xs ${
                        msg.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>

                  {msg.sender === "user" && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <CardContent className="border-t border-border p-4">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <Input
                placeholder="Type your message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Replies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-left"
              onClick={() =>
                setInputMessage("Show me today's DOER schedule")
              }
            >
              Show today's schedule
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-left"
              onClick={() =>
                setInputMessage("Who is available for emergency shifts?")
              }
            >
              Available for emergency
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-left"
              onClick={() =>
                setInputMessage("Generate this week's attendance report")
              }
            >
              Attendance report
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-left"
              onClick={() => setInputMessage("Send shift reminders to all DOER")}
            >
              Send reminders
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
