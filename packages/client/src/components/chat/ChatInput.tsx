import { type KeyboardEvent } from 'react';
import { Button } from '../ui/button';
import { FaArrowUp } from 'react-icons/fa6';
import { useForm } from 'react-hook-form';

export type ChatForm = {
   prompt: string;
};

type Props = {
   onSubmit: (data: ChatForm) => void;
};

const ChatInput = ({ onSubmit }: Props) => {
   const { register, handleSubmit, formState, reset } = useForm<ChatForm>();

   const submit = handleSubmit((data) => {
      reset({ prompt: '' });
      onSubmit(data);
   });

   const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault();
         submit();
      }
   };
   return (
      <form
         onSubmit={submit}
         onKeyDown={onKeyDown}
         className="flex flex-col gap-2 border-2 rounded-3xl items-end p-4"
      >
         <textarea
            {...register('prompt', {
               required: true,
               validate: (data) => data.trim().length > 0,
            })}
            autoFocus
            placeholder="Ask anything..."
            className="w-full border-0 focus:outline-0 resize-none hover:cursor-pointer"
            maxLength={1000}
         />{' '}
         <Button disabled={!formState.isValid} className="rounded-full w-9 h-9">
            <FaArrowUp />
         </Button>
      </form>
   );
};

export default ChatInput;
