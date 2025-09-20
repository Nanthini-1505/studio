'use client';

import type { Flashcard as FlashcardType } from '@/lib/types';
import { useState, useMemo, useCallback } from 'react';
import { Flashcard } from '@/components/flashcard';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Shuffle, Printer } from 'lucide-react';

interface FlashcardViewerProps {
  flashcards: FlashcardType[];
}

export function FlashcardViewer({ flashcards }: FlashcardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const shuffleArray = useCallback((array: FlashcardType[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }, []);

  const [shuffledCards, setShuffledCards] = useState(() =>
    shuffleArray(flashcards)
  );

  const handleShuffle = () => {
    setShuffledCards(shuffleArray(flashcards));
    setCurrentIndex(0);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % shuffledCards.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + shuffledCards.length) % shuffledCards.length
    );
  };
  
  const handleExport = () => {
    try {
      const data = btoa(JSON.stringify(flashcards));
      const url = `/print?cards=${encodeURIComponent(data)}`;
      window.open(url, '_blank');
    } catch (error) {
      console.error('Failed to encode flashcards for printing:', error);
      // You might want to show a toast notification here
      alert('Could not prepare flashcards for printing.');
    }
  };

  const currentCard = shuffledCards[currentIndex];
  const progressValue = ((currentIndex + 1) / shuffledCards.length) * 100;

  return (
    <div className="w-full">
      <Flashcard
        key={currentIndex}
        question={currentCard.question}
        answer={currentCard.answer}
      />
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <Button variant="outline" size="icon" onClick={handleShuffle} aria-label="Shuffle cards">
            <Shuffle className="h-4 w-4" />
          </Button>
           <Button variant="outline" size="icon" onClick={handleExport} aria-label="Print cards">
            <Printer className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrev}
            aria-label="Previous card"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium text-muted-foreground">
            {currentIndex + 1} / {shuffledCards.length}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNext}
            aria-label="Next card"
          >
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <Progress value={progressValue} className="mt-4" />
    </div>
  );
}
