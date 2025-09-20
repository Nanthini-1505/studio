'use server';
/**
 * @fileOverview Generates flashcards from a given topic.
 *
 * - generateFlashcardsFromTopic - A function that generates flashcards from a topic.
 * - GenerateFlashcardsFromTopicInput - The input type for the generateFlashcardsFromTopic function.
 * - GenerateFlashcardsFromTopicOutput - The return type for the generateFlashcardsFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFlashcardsFromTopicInputSchema = z.object({
  topic: z.string().describe('The topic to generate flashcards for.'),
  numberOfCards: z
    .number()
    .default(5)
    .describe('The number of flashcards to generate.'),
});
export type GenerateFlashcardsFromTopicInput = z.infer<
  typeof GenerateFlashcardsFromTopicInputSchema
>;

const FlashcardSchema = z.object({
  question: z.string().describe('The question for the flashcard.'),
  answer: z.string().describe('The answer to the question.'),
});

const GenerateFlashcardsFromTopicOutputSchema = z.object({
  flashcards: z.array(FlashcardSchema).describe('The generated flashcards.'),
});
export type GenerateFlashcardsFromTopicOutput = z.infer<
  typeof GenerateFlashcardsFromTopicOutputSchema
>;

export async function generateFlashcardsFromTopic(
  input: GenerateFlashcardsFromTopicInput
): Promise<GenerateFlashcardsFromTopicOutput> {
  return generateFlashcardsFromTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFlashcardsFromTopicPrompt',
  input: {schema: GenerateFlashcardsFromTopicInputSchema},
  output: {schema: GenerateFlashcardsFromTopicOutputSchema},
  prompt: `You are an expert in generating flashcards for any given topic.

  Generate {{{numberOfCards}}} flashcards for the topic: {{{topic}}}.

  Each flashcard should have a question and an answer.

  The questions should be clear and the answers should be concise.

  The output should be a JSON object with a "flashcards" property that is an array of flashcard objects.
  Each flashcard object should have a "question" and an "answer" property.
  Make sure that the questions are diverse and cover different aspects of the topic.
  The flashcards must be informative and educational.
  Ensure the response is well-formatted and easy to parse.
  Avoid any introductory or concluding remarks, stick to the JSON format only.
  Here is the output schema:
  {
    "flashcards": [
      {
        "question": "string",
        "answer": "string"
      }
    ]
  }
  `,
});

const generateFlashcardsFromTopicFlow = ai.defineFlow(
  {
    name: 'generateFlashcardsFromTopicFlow',
    inputSchema: GenerateFlashcardsFromTopicInputSchema,
    outputSchema: GenerateFlashcardsFromTopicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
