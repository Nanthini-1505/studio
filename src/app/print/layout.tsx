import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Print Flashcards',
};

export default function PrintLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
