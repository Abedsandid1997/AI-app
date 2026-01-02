import OpenAI from 'openai';

const client = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});

type GenerateTextOptions = {
   model?: string;
   prompt: string;
   temperature?: number;
   instructions?: string;
   maxTokens?: number;
   previousResponseId?: string;
};
type ClientResponse = {
   id: string;
   text: string;
};

export const llmClient = {
   async generetaText({
      model = 'gpt-4o-mini',
      prompt,
      temperature = 0.2,
      instructions,
      maxTokens = 500,
      previousResponseId,
   }: GenerateTextOptions): Promise<ClientResponse> {
      const response = await client.responses.create({
         model,
         temperature,
         input: prompt,
         instructions,
         max_output_tokens: maxTokens,
         previous_response_id: previousResponseId,
      });
      return { id: response.id, text: response.output_text };
   },
};
