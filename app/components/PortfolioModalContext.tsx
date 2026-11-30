'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';

const ResumeViewer = dynamic(() => import('./ResumeViewer'), { ssr: false });
const CoverLetterViewer = dynamic(() => import('./CoverLetterViewer'), { ssr: false });

interface PortfolioModalContextValue {
  openResume: () => void;
  closeResume: () => void;
  openCoverLetter: () => void;
  closeCoverLetter: () => void;
}

const PortfolioModalContext = createContext<PortfolioModalContextValue | null>(null);

export function PortfolioModalProvider({ children }: { children: React.ReactNode }) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCoverLetterOpen, setIsCoverLetterOpen] = useState(false);

  const openResume = useCallback(() => setIsResumeOpen(true), []);
  const closeResume = useCallback(() => setIsResumeOpen(false), []);
  const openCoverLetter = useCallback(() => setIsCoverLetterOpen(true), []);
  const closeCoverLetter = useCallback(() => setIsCoverLetterOpen(false), []);

  return (
    <PortfolioModalContext.Provider
      value={{ openResume, closeResume, openCoverLetter, closeCoverLetter }}
    >
      {children}
      {isResumeOpen && <ResumeViewer isOpen={isResumeOpen} onClose={closeResume} />}
      {isCoverLetterOpen && (
        <CoverLetterViewer isOpen={isCoverLetterOpen} onClose={closeCoverLetter} />
      )}
    </PortfolioModalContext.Provider>
  );
}

export function usePortfolioModals() {
  const context = useContext(PortfolioModalContext);
  if (!context) {
    throw new Error('usePortfolioModals must be used within a PortfolioModalProvider');
  }
  return context;
}
