'use server';

import { generateFlashcardsFromText } from '@/ai/flows/generate-flashcards-from-text';
import { generateFlashcardsFromTopic } from '@/ai/flows/generate-flashcards-from-topic';
import { z } from 'zod';

const topicSchema = z.object({
  topic: z.string().min(3, 'Topic must be at least 3 characters long.'),
  numberOfCards: z.number().min(1).max(20),
});

const textSchema = z.object({
  text: z.string().min(20, 'Text must be at least 20 characters long.'),
  cardLimit: z.number().min(1).max(20),
});

export async function handleGenerateFromTopic(formData: {
  topic: string;
  numberOfCards: number;
}) {
  try {
    const validatedData = topicSchema.parse(formData);
    const result = await generateFlashcardsFromTopic(validatedData);
    return { success: true, data: result.flashcards };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    console.error(error);
    return { success: false, error: 'An unexpected error occurred.' };
  }
}

export async function handleGenerateFromText(formData: {
  text: string;
  cardLimit: number;
}) {
  try {
    const validatedData = textSchema.parse(formData);
    const result = await generateFlashcardsFromText(validatedData);
    return { success: true, data: result.flashcards };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    console.error(error);
    return { success: false, error: 'An unexpected error occurred.' };
  }
}
