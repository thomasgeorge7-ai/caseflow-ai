import React from 'react';
import CaseBreakdown, { CaseBreakdownProps } from './CaseBreakdown';

interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  breakdown?: CaseBreakdownProps;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ role, content, breakdown }) => {
  const isAssistant = role === 'assistant';
  
  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-6`}>
      <div
        className={`${
          breakdown ? 'w-full' : 'max-w-[80%]'
        } rounded-2xl px-4 py-3 ${
          isAssistant
            ? 'bg-white border border-neutral-200 text-neutral-800'
            : 'bg-primary-600 text-white'
        } shadow-sm transition-all duration-300`}
      >
        <p className={`text-sm md:text-base whitespace-pre-wrap ${breakdown ? 'mb-6 font-medium text-neutral-600' : ''}`}>
          {content}
        </p>
        
        {breakdown && <CaseBreakdown {...breakdown} />}
      </div>
    </div>
  );
};

export default ChatBubble;
