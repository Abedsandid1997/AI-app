const TypingIndicator = ({ typing }: { typing: boolean }) => {
   if (!typing) return null;
   return (
      <div className="flex self-start gap-1 bg-gray-200 px-3 py-3 rounded-xl">
         <Dot />
         <Dot className="[animation-delay:0.2s]" />
         <Dot className="[animation-delay:0.4s]" />
      </div>
   );
};

const Dot = ({ className }: { className?: string }) => (
   <div
      className={`rounded-full w-2 h-2 bg-gray-800 animate-bounce ${className}`}
   />
);
export default TypingIndicator;
