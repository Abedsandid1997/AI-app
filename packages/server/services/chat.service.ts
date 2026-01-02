import OpenAI from 'openai';
import { conversationsRepository } from '../repositories/conversation.repository';
import fs from 'fs';
import path from 'path';
import template from '../prompts/chatbot.txt';
import { llmClient } from '../llm/client';

const parkinfo = fs.readFileSync(
   path.join(__dirname, '..', 'prompts', 'WonderWorld.md'),
   'utf-8'
);
const instructions = template.replace('{{PARK_INFO}}', parkinfo);
type ChatResponse = {
   id: string;
   message: string;
};

export const chatService = {
   async sendMessage(
      prompt: string,
      conversationId: string
   ): Promise<ChatResponse> {
      const response = await llmClient.generetaText({
         instructions,
         prompt,
         maxTokens: 100,
         previousResponseId:
            conversationsRepository.getLastResponseId(conversationId),
      });

      conversationsRepository.setLastResponseId(conversationId, response.id);
      return {
         id: response.id,
         message: response.text,
      };
   },
};
