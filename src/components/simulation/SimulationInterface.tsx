'use client';

import React, { useState, useRef, useEffect } from 'react';
import ChatBubble from '../chat/ChatBubble';
import MessageInput from '../chat/MessageInput';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { ArrowLeft, RefreshCw, Star, Info, AlertTriangle } from 'lucide-react';

interface SimulationScenario {
  id: string;
  title: string;
  adversaryRole: string;
  initialMessage: string;
  context: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface SimulationInterfaceProps {
  scenario: SimulationScenario;
  onBack: () => void;
}

const SimulationInterface: React.FC<SimulationInterfaceProps> = ({ scenario, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: scenario.initialMessage,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Mock adversary logic
    setTimeout(() => {
      let adversaryResponse = "";
      
      if (messages.length < 6) {
        if (content.toLowerCase().includes('sorry') || content.toLowerCase().includes('please')) {
          adversaryResponse = "Being polite is fine, but I need to know specifically how you plan to resolve this. What is your offer?";
        } else if (content.toLowerCase().includes('legal') || content.toLowerCase().includes('lawyer')) {
          adversaryResponse = "You can mention lawyers all you want, but the facts remain. We are within our rights to pursue this. How do you respond?";
        } else {
          adversaryResponse = "I hear you. However, our position hasn't changed. We need a clear commitment or we'll have to take the next step. What's your final word on this?";
        }
      } else {
        adversaryResponse = "I've heard enough for now. I'll take this into consideration and we'll be in touch. [Simulation Concluded]";
        setIsFinished(true);
        setFeedback([
          "Tonal Analysis: You maintained a professional and calm tone throughout the interaction.",
          "Strategy: You clearly stated your position, but could have been more specific with dates and figures earlier on.",
          "Legal Awareness: Good job referencing the lease/contract terms correctly.",
          "Outcome: Moderate. The adversary remains firm but is now aware of your specific grievances."
        ]);
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: adversaryResponse,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 h-[calc(100vh-100px)] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Scenarios
          </Button>
          <h2 className="text-xl font-bold text-neutral-900">{scenario.title}</h2>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Restart
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 overflow-hidden">
        {/* Left Sidebar: Context & Info */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto pr-2">
          <Card className="p-4 bg-primary-50 border-primary-100">
            <div className="flex items-center gap-2 mb-2 text-primary-700">
              <Info className="w-4 h-4" />
              <h3 className="font-semibold text-sm">Your Context</h3>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed italic">
              "{scenario.context}"
            </p>
          </Card>
          
          <Card className="p-4 bg-amber-50 border-amber-100">
            <div className="flex items-center gap-2 mb-2 text-amber-700">
              <AlertTriangle className="w-4 h-4" />
              <h3 className="font-semibold text-sm">Objective</h3>
            </div>
            <ul className="text-xs text-neutral-600 space-y-2 list-disc pl-4 mb-4">
              <li>Remain calm and professional.</li>
              <li>State your facts clearly.</li>
              <li>Ask for a specific resolution.</li>
            </ul>
            <div className="pt-4 border-t border-amber-200">
              <p className="text-[10px] text-amber-800 leading-tight">
                <strong>Disclaimer:</strong> This simulation is for educational practice only and does not constitute legal advice.
              </p>
            </div>
          </Card>
        </div>

        {/* Main Simulation Chat */}
        <div className="lg:col-span-3 flex flex-col bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-neutral-100 bg-neutral-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                {scenario.adversaryRole[0]}
              </div>
              <div>
                <p className="text-sm font-bold text-neutral-900">{scenario.adversaryRole}</p>
                <p className="text-[10px] text-green-600 font-medium flex items-center">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
                  Connected
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <ChatBubble key={message.id} role={message.role} content={message.content} />
            ))}
            {isTyping && (
              <div className="flex justify-start mb-4">
                <div className="bg-neutral-100 rounded-2xl px-4 py-3">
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

          <div className="p-4 border-t border-neutral-100">
            {isFinished ? (
              <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-xl">
                <div className="flex flex-col items-center text-center mb-6">
                  <Star className="w-12 h-12 text-indigo-500 mb-3" />
                  <h3 className="text-lg font-bold text-indigo-900 mb-1">Simulation Complete!</h3>
                  <p className="text-sm text-indigo-700">You successfully navigated the interaction. Here is your performance breakdown:</p>
                </div>
                
                <div className="grid gap-3 mb-6">
                  {feedback.map((item, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-lg border border-indigo-200 text-sm text-indigo-900 flex gap-3">
                      <span className="font-bold text-indigo-500">•</span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex justify-center gap-3">
                  <Button variant="primary" onClick={onBack}>Back to Scenarios</Button>
                  <Button variant="outline" onClick={() => window.location.reload()}>Try Again</Button>
                </div>
              </div>
            ) : (
              <MessageInput onSendMessage={handleSendMessage} disabled={isTyping} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimulationInterface;
