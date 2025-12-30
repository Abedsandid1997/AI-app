import type { Request, Response } from 'express';
import { z } from 'zod';
import { chatService } from '../services/chat.service';
const chatschema = z.object({
   prompt: z
      .string()
      .trim()
      .min(1, 'Prompt is required')
      .max(1000, 'Promppt is too long (max 1000 characters)'),
   conversationId: z.uuid(),
});

export const chatController = {
   async sendMessage(req: Request, res: Response) {
      const validation = chatschema.safeParse(req.body);
      if (!validation.success) {
         res.status(400).json(validation.error.format());
         return;
      }

      try {
         const { prompt, conversationId } = req.body;
         const response = await chatService.sendMessage(prompt, conversationId);

         res.json({ message: response.message });
      } catch (error) {
         res.status(500).json({
            messafe: 'Faild to generate a response',
            error,
         });
      }
   },
};
