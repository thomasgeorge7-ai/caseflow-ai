import { Metadata } from 'next';
import ChatContainer from '@/components/chat/ChatContainer';

export const metadata: Metadata = {
  title: 'Chat - CaseFlow AI',
  description: 'Describe your legal or financial situation for guidance',
};

export default function ChatPage() {
  return (
    <div className="h-full">
      <ChatContainer />
    </div>
  );
}
