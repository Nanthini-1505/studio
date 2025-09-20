'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { FlipHorizontal } from 'lucide-react';

interface FlashcardProps {
  question: string;
  answer: string;
}

export function Flashcard({ question, answer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group perspective h-48 w-full cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsFlipped(!isFlipped)}
      aria-label="Flashcard, press to flip"
    >
      <div
        className={cn(
          'relative h-full w-full preserve-3d transition-transform duration-700',
          isFlipped && 'rotate-y-180'
        )}
      >
        {/* Front of the card */}
        <Card className="absolute flex h-full w-full items-center justify-center backface-hidden">
          <CardContent className="p-6 text-center">
            <p className="text-lg font-semibold">{question}</p>
          </CardContent>
          <div className="absolute bottom-2 right-2 flex items-center gap-1 text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
            <FlipHorizontal className="h-3 w-3" />
            <span>Flip</span>
          </div>
        </Card>

        {/* Back of the card */}
        <Card className="absolute flex h-full w-full items-center justify-center backface-hidden rotate-y-180 bg-secondary">
          <CardContent className="p-6 text-center">
            <p className="text-base">{answer}</p>
          </CardContent>
           <div className="absolute bottom-2 right-2 flex items-center gap-1 text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
            <FlipHorizontal className="h-3 w-3" />
            <span>Flip</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
