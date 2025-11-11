import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, Send, Sparkles, Calendar, DollarSign, MapPin } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function JobAIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI job assistant. I can help you find jobs, check your schedule, track earnings, and answer questions about your work. How can I help you today?",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const quickActions = [
    { icon: Sparkles, label: 'Find Jobs', prompt: 'Show me available jobs' },
    { icon: Calendar, label: 'My Schedule', prompt: 'What\'s my schedule?' },
    { icon: DollarSign, label: 'Earnings', prompt: 'Show my earnings' },
    { icon: MapPin, label: 'Nearby Jobs', prompt: 'Jobs near me' },
  ];

  const handleSendMessage = (text: string = inputMessage) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = '';
      
      if (text.toLowerCase().includes('job') && text.toLowerCase().includes('find')) {
        aiResponse = "I found 5 relevant jobs for you! Here are the top matches:\n\n1. Event Server at Grand Hotel - $25/hr\n2. Warehouse Associate at QuickShip - $22/hr\n3. Delivery Driver at FastTrack - $20/hr\n\nWould you like more details about any of these?";
      } else if (text.toLowerCase().includes('schedule')) {
        aiResponse = "You have 3 upcoming jobs:\n\n• Oct 24 - Retail Sales (9AM-5PM) - $160\n• Oct 25 - Event Staff (2PM-10PM) - $200\n• Oct 26 - Warehouse (7AM-3PM) - $176\n\nYour total projected earnings: $536";
      } else if (text.toLowerCase().includes('earning')) {
        aiResponse = "Your earnings summary:\n\n💰 Total Balance: $560\n📊 This Month: $850\n✅ Completed Jobs: 4\n⏳ Pending Payment: $160\n\nYou're doing great!";
      } else if (text.toLowerCase().includes('near')) {
        aiResponse = "Found 3 jobs near your location:\n\n1. Delivery Driver - City Wide (1.2km away) - $20/hr\n2. Event Server - Downtown (2.3km away) - $25/hr\n3. Retail Sales - Shopping Mall (3.7km away) - $18/hr\n\nAll positions are available this week!";
      } else {
        aiResponse = "I understand! I can help you with:\n\n✨ Finding suitable jobs based on your skills\n📅 Managing your work schedule\n💰 Tracking your earnings\n📍 Locating nearby opportunities\n⚙️ Setting your availability\n\nWhat would you like to know more about?";
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <div className="space-y-4">
      {/* AI Assistant Header */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-xl">AI Job Assistant</CardTitle>
              <p className="text-sm text-purple-100">Always here to help you succeed</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {quickActions.map((action) => (
          <Button
            key={action.label}
            variant="outline"
            className="h-auto py-4 flex flex-col items-center gap-2 hover:bg-purple-50 hover:border-purple-300 transition-colors"
            onClick={() => handleSendMessage(action.prompt)}
          >
            <action.icon className="h-5 w-5 text-purple-600" />
            <span className="text-xs font-medium">{action.label}</span>
          </Button>
        ))}
      </div>

      {/* Chat Area */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-0">
          <ScrollArea className="h-[500px] p-6">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.sender === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <Avatar className={`h-10 w-10 flex-shrink-0 ${
                    message.sender === 'ai' 
                      ? 'bg-gradient-to-br from-purple-600 to-purple-700' 
                      : 'bg-gradient-to-br from-blue-600 to-blue-700'
                  }`}>
                    <AvatarFallback className="text-white">
                      {message.sender === 'ai' ? <Bot className="h-5 w-5" /> : 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`flex-1 rounded-2xl p-4 max-w-[80%] ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white ml-auto'
                        : 'bg-purple-50 text-foreground'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                    <p
                      className={`text-xs mt-2 ${
                        message.sender === 'user' ? 'text-blue-100' : 'text-muted-foreground'
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Input Area */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask me anything about jobs..."
              className="flex-1 rounded-xl"
            />
            <Button 
              type="submit"
              size="icon"
              className="h-10 w-10 rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
