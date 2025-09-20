'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import type { Flashcard } from '@/lib/types';

function PrintView() {
  const searchParams = useSearchParams();
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const encodedCards = searchParams.get('cards');
    if (encodedCards) {
      try {
        const decodedCards = atob(decodeURIComponent(encodedCards));
        const parsedCards: Flashcard[] = JSON.parse(decodedCards);
        setCards(parsedCards);
        // Trigger print dialog after cards are rendered
        setTimeout(() => window.print(), 500);
      } catch (e) {
        console.error('Failed to parse cards for printing:', e);
        setError('Invalid card data. Please try exporting again.');
      }
    } else {
      setError('No card data found. Please go back and generate flashcards first.');
    }
  }, [searchParams]);

  if (error) {
    return <div className="p-8 text-center text-red-600">{error}</div>;
  }

  if (cards.length === 0) {
    return <div className="p-8 text-center">Loading printable cards...</div>;
  }

  return (
    <div className="p-4 sm:p-8">
      <style>
        {`
          @media print {
            body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .no-print { display: none; }
            .card-container { page-break-inside: avoid; }
          }
        `}
      </style>
      <div className="mb-8 text-center no-print">
        <h1 className="text-2xl font-bold">Your Flashcards</h1>
        <p className="text-gray-600">Your print dialog should open automatically. If not, please use your browser's print function (Ctrl/Cmd + P).</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card, index) => (
          <div key={index} className="border-2 border-black rounded-lg p-4 card-container bg-white flex flex-col gap-3">
            <div className="border-b-2 border-dashed border-gray-400 pb-2">
              <h3 className="font-bold text-lg">Q: {card.question}</h3>
            </div>
            <div>
              <p className="text-gray-800">A: {card.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PrintPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PrintView />
        </Suspense>
    )
}
