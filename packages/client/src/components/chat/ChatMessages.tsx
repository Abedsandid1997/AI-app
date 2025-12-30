import React, { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';

export type Messages = {
   content: string;
   role: 'user' | 'bot';
};

type Props = {
   messages: Messages[];
};
const ChatMessages = ({ messages }: Props) => {
   const divRef = useRef<HTMLDivElement | null>(null);
   const onCopyMessage = (e: React.ClipboardEvent) => {
      const selection = window.getSelection()?.toString().trim();
      if (selection) {
         e.preventDefault();
         e.clipboardData.setData('text/plain', selection);
      }
   };

   useEffect(() => {
      divRef.current?.scrollIntoView({ behavior: 'smooth' });
   }, [messages]);

   return (
      <div className="flex flex-col gap-3">
         {messages.map((message, index) => (
            <div
               key={index}
               onCopy={onCopyMessage}
               ref={index === messages.length - 1 ? divRef : null}
               className={`rounded-xl py-1 px-3 max-w-md ${
                  message.role === 'user'
                     ? 'bg-blue-500 text-white self-end'
                     : 'bg-gray-200 text-black self-start'
               }`}
            >
               <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
         ))}
      </div>
   );
};

export default ChatMessages;
