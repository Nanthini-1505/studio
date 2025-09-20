'use client';

import type { Flashcard as FlashcardType } from '@/lib/types';
import { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { FlashcardGenerator } from '@/components/flashcard-generator';
import { FlashcardViewer } from '@/components/flashcard-viewer';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export default function Home() {
  const [flashcards, setFlashcards] = useState<FlashcardType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold font-headline">FlashLearn</h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-4xl gap-6">
          <FlashcardGenerator
            setIsLoading={setIsLoading}
            setFlashcards={setFlashcards}
            setError={setError}
            disabled={isLoading}
          />

          <div className="mt-4">
            {isLoading && (
              <div className="space-y-4">
                <Skeleton className="h-48 w-full" />
                <div className="flex justify-between">
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-10 w-24" />
                </div>
              </div>
            )}
            {error && !isLoading && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Generation Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {!isLoading && !error && flashcards.length > 0 && (
              <FlashcardViewer key={flashcards.length} flashcards={flashcards} />
            )}
            {!isLoading && !error && flashcards.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold tracking-tight">
                  Your flashcards will appear here
                </h3>
                <p className="text-muted-foreground">
                  Enter a topic or text above to get started.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
