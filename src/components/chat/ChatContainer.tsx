'use client';

import React, { useState, useRef, useEffect } from 'react';
import ChatBubble from './ChatBubble';
import MessageInput from './MessageInput';
import CaseBreakdown from './CaseBreakdown';
import { CaseBreakdownProps } from './CaseBreakdown';
import { useAppStore } from '@/store';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  breakdown?: CaseBreakdownProps;
}

const ChatContainer: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm CaseFlow AI. Describe your legal or financial situation in plain English, and I'll help you break it down and prepare for it.\n\nTry mentioning something like 'landlord dispute' or 'debt collection' to see a smart breakdown.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentCaseId, setCurrentCaseId] = useState<string | null>(null);
  const { addCase, addMessage, setCaseBreakdown, currentCase } = useAppStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: content, 
          caseId: currentCaseId 
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 403 && errorData.message.includes('limit')) {
          const limitMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: `⚠️ ${errorData.message} Please upgrade to Pro for unlimited cases.`,
          };
          setMessages((prev) => [...prev, limitMessage]);
          setIsTyping(false);
          return;
        }
        throw new Error('Failed to send message');
      }

      const data = await response.json();
      
      // Update current case ID if new case was created
      if (data.caseId && !currentCaseId) {
        setCurrentCaseId(data.caseId);
        
        // Add to store if new case
        if (data.case) {
          addCase({
            id: data.case.id,
            userId: 'user-1',
            title: data.case.title,
            description: data.case.description,
            category: data.case.category,
            status: 'active',
            createdAt: new Date(data.case.created_at || Date.now()),
            updatedAt: new Date(data.case.updated_at || Date.now()),
            messages: [],
            breakdown: data.case.breakdown,
            documents: [],
          });
        }
      }

      // Create assistant message with breakdown if available
      let assistantMessage: Message;
      
      if (data.case?.breakdown) {
        assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.case.breakdown.summary || "I've analyzed your situation. Here's your Smart Case Breakdown:",
          breakdown: data.case.breakdown,
        };
        
        // Update store with breakdown
        if (data.caseId) {
          setCaseBreakdown(data.caseId, data.case.breakdown);
        }
      } else {
        assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.messages?.[0]?.content || data.case?.description || "I've received your message. How else can I help?",
        };
      }
      
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I apologize, but I encountered an error processing your request. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] max-w-4xl mx-auto">
      <div className="flex-1 overflow-y-auto px-4 py-8 space-y-4">
        {messages.map((message, index) => (
          <div key={message.id}>
            <ChatBubble key={message.id} role={message.role} content={message.content} />
            {message.breakdown && (
              <div className="mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <CaseBreakdown {...message.breakdown} />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="bg-white border border-neutral-200 rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                <div className="w-2 h-2 bg-neutral-300 rounded-full animate-bounce [animation-delay:-.5s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="px-4 pb-8">
        <MessageInput onSendMessage={handleSendMessage} disabled={isTyping} />
        <p className="mt-4 text-[10px] text-center text-neutral-400">
          CaseFlow AI is for educational purposes only and does not provide legal advice. 
          Consult a licensed attorney for legal decisions.
        </p>
      </div>
    </div>
  );
};

export default ChatContainer;
