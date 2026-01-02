import { useRef, useState } from 'react';
import axios from 'axios';
import TypingIndicator from './TypingIndicator';
import type { Messages } from './ChatMessages';
import ChatMessages from './ChatMessages';
import ChatInput, { type ChatForm } from './ChatInput';
import popSound from '@/assets/sounds/pop.mp3';
import notificationSound from '@/assets/sounds/notification.mp3';

const popAudio = new Audio(popSound);
popAudio.volume = 0.2;

const notificationAudio = new Audio(notificationSound);
notificationAudio.volume = 0.2;
type Response = {
   message: string;
};

const ChatBot = () => {
   const [messages, setMessages] = useState<Messages[]>([]);
   const [isTyping, setIstyping] = useState(false);
   const [error, setError] = useState('');
   const conversationId = useRef(crypto.randomUUID());
   const sendData = async ({ prompt }: ChatForm) => {
      try {
         setIstyping(true);
         setError('');
         setMessages((prev) => [...prev, { content: prompt, role: 'user' }]);
         popAudio.play();
         const { data } = await axios.post<Response>('/api/chat', {
            prompt,
            conversationId: conversationId.current,
         });

         setMessages((prev) => [
            ...prev,
            { content: data.message, role: 'bot' },
         ]);
         notificationAudio.play();
      } catch (error) {
         console.log(error);
         setError('Something went wrong, please try agin later!');
      } finally {
         setIstyping(false);
      }
   };

   return (
      <div className="flex flex-col h-full w-3xl self-center">
         <div className="flex flex-1 flex-col gap-3 mb-10 overflow-y-auto">
            <ChatMessages messages={messages} />
            {error && <p className="text-red-500">{error}</p>}
            <TypingIndicator typing={isTyping} />
         </div>
         <ChatInput onSubmit={sendData} />
      </div>
   );
};

export default ChatBot;
