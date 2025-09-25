import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { t } from '@/utils/translation';
import { 
  MessageSquare, 
  Send, 
  Users, 
  Clock,
  User,
  Store as StoreIcon
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Marketplace: React.FC = () => {
  const { user } = useAuth();
  const { language, messages, addMessage } = useApp();
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !user) return;

    addMessage({
      senderId: user.id,
      senderName: user.name,
      senderRole: user.role,
      content: newMessage.trim(),
      type: 'general'
    });

    setNewMessage('');
    
    toast({
      title: language === 'hi' ? 'संदेश भेजा गया' : 'Message Sent',
      description: language === 'hi' ? 'आपका संदेश भेज दिया गया है' : 'Your message has been sent'
    });
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) {
      return language === 'hi' ? 'अभी' : 'Just now';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes} ${language === 'hi' ? 'मिनट पहले' : 'min ago'}`;
    } else if (diffInMinutes < 24 * 60) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours} ${language === 'hi' ? 'घंटे पहले' : 'hr ago'}`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getRoleColor = (role: string) => {
    return role === 'Shop Manager' 
      ? 'bg-blue-100 text-blue-800' 
      : 'bg-green-100 text-green-800';
  };

  const getRoleIcon = (role: string) => {
    return role === 'Shop Manager' ? StoreIcon : User;
  };

  // Get unique active users from messages
  const activeUsers = Array.from(
    new Set(messages.map(m => m.senderId))
  ).map(id => {
    const message = messages.find(m => m.senderId === id);
    return message ? {
      id,
      name: message.senderName,
      role: message.senderRole
    } : null;
  }).filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {t('marketplace', language)}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'hi' 
              ? 'दुकानदारों और ग्राहकों के बीच चर्चा'
              : 'Discussion between shop managers and consumers'
            }
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Active Users Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <Users className="h-5 w-5" />
                <span>
                  {language === 'hi' ? 'सक्रिय उपयोगकर्ता' : 'Active Users'}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activeUsers.map((activeUser) => {
                  if (!activeUser) return null;
                  
                  const RoleIcon = getRoleIcon(activeUser.role);
                  
                  return (
                    <div key={activeUser.id} className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {activeUser.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {activeUser.name}
                        </p>
                        <div className="flex items-center space-x-1">
                          <RoleIcon className="h-3 w-3" />
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getRoleColor(activeUser.role)}`}
                          >
                            {t(activeUser.role === 'Shop Manager' ? 'shop_manager' : 'consumer', language)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
                
                {activeUsers.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    {language === 'hi' 
                      ? 'कोई सक्रिय उपयोगकर्ता नहीं'
                      : 'No active users'
                    }
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>{t('general_discussion', language)}</span>
              </CardTitle>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">
                      {language === 'hi' ? 'कोई संदेश नहीं' : 'No Messages Yet'}
                    </h3>
                    <p className="text-muted-foreground">
                      {language === 'hi' 
                        ? 'बातचीत शुरू करने के लिए पहला संदेश भेजें'
                        : 'Be the first to start the conversation'
                      }
                    </p>
                  </div>
                ) : (
                  messages.map((message) => {
                    const isOwnMessage = message.senderId === user?.id;
                    const RoleIcon = getRoleIcon(message.senderRole);
                    
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                            isOwnMessage
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-secondary text-secondary-foreground'
                          }`}
                        >
                          {!isOwnMessage && (
                            <div className="flex items-center space-x-2 mb-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className="text-xs">
                                  {message.senderName.split(' ').map(n => n[0]).join('').toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex items-center space-x-1">
                                <span className="font-medium text-sm">
                                  {message.senderName}
                                </span>
                                <RoleIcon className="h-3 w-3" />
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${getRoleColor(message.senderRole)}`}
                                >
                                  {t(message.senderRole === 'Shop Manager' ? 'shop_manager' : 'consumer', language)}
                                </Badge>
                              </div>
                            </div>
                          )}
                          
                          <p className="text-sm whitespace-pre-wrap break-words">
                            {message.content}
                          </p>
                          
                          <div className="flex items-center justify-end space-x-1 mt-2">
                            <Clock className="h-3 w-3 opacity-70" />
                            <span className="text-xs opacity-70">
                              {formatTime(message.timestamp)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              <Separator />

              {/* Message Input */}
              <div className="p-4">
                <form onSubmit={handleSendMessage} className="flex space-x-2">
                  <Input
                    type="text"
                    placeholder={t('type_message', language)}
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1"
                    maxLength={500}
                  />
                  <Button type="submit" disabled={!newMessage.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
                <p className="text-xs text-muted-foreground mt-2">
                  {language === 'hi' 
                    ? `${500 - newMessage.length} अक्षर बचे हैं`
                    : `${500 - newMessage.length} characters remaining`
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Guidelines */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-medium mb-2">
            {language === 'hi' ? 'चर्चा दिशानिर्देश' : 'Discussion Guidelines'}
          </h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• {language === 'hi' 
              ? 'सभी के साथ सम्मानजनक व्यवहार करें'
              : 'Be respectful to all participants'
            }</li>
            <li>• {language === 'hi' 
              ? 'कीमत और उपलब्धता के बारे में पूछताछ का स्वागत है'
              : 'Inquiries about prices and availability are welcome'
            }</li>
            <li>• {language === 'hi' 
              ? 'व्यक्तिगत जानकारी साझा न करें'
              : 'Do not share personal information'
            }</li>
            <li>• {language === 'hi' 
              ? 'स्टॉक की जानकारी के लिए दुकानदारों से संपर्क करें'
              : 'Contact shop managers for stock information'
            }</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default Marketplace;