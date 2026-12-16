import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { IntroductionAndFramework } from './components/IntroductionAndFramework';
import { LaunchFaqContactFooter } from './components/LaunchFaqContactFooter';
import {
  CorporateEnquiryModal,
  DiscoverBookModal,
  LegalModal,
  PublisherPurchaseModal,
  ResearchArticleModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { OrganisationsSection } from './components/OrganisationsSection';
import { ResearchSection } from './components/ResearchSection';
import { SeriesAndAuthorSection } from './components/SeriesAndAuthorSection';
import { type ResearchArticle } from './content/siteContent';

export default function App() {
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [discoverModalOpen, setDiscoverModalOpen] = useState(false);
  const [corporateModalOpen, setCorporateModalOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<ResearchArticle | null>(null);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);
  const [selectedBookInterest, setSelectedBookInterest] = useState('');

  const jumpToPreLaunch = (bookTitle?: string) => {
    if (bookTitle) {
      setSelectedBookInterest(bookTitle);
    }
    const target = document.getElementById('pre-launch');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111820]">
      <Navbar />

      <main>
        <HeroSection />

        <IntroductionAndFramework
          onOpenDiscoverBook={() => setDiscoverModalOpen(true)}
          onOpenBuyBook={() => setBuyModalOpen(true)}
        />

        <ResearchSection onSelectArticle={(article) => setSelectedArticle(article)} />

        <OrganisationsSection onOpenCorporateEnquiry={() => setCorporateModalOpen(true)} />

        <SeriesAndAuthorSection onNotifyBook={(title) => jumpToPreLaunch(title)} />
      </main>

      <LaunchFaqContactFooter
        selectedBookInterest={selectedBookInterest}
        onClearBookInterest={() => setSelectedBookInterest('')}
        onOpenLegal={(type) => setLegalType(type)}
        onOpenCorporateEnquiry={() => setCorporateModalOpen(true)}
        onOpenBuyBook={() => setBuyModalOpen(true)}
      />

      {/* Interactive Modals */}
      <PublisherPurchaseModal
        isOpen={buyModalOpen}
        onClose={() => setBuyModalOpen(false)}
        onJumpToPreLaunch={() => jumpToPreLaunch('Book 01 — THE YAWN')}
      />

      <DiscoverBookModal
        isOpen={discoverModalOpen}
        onClose={() => setDiscoverModalOpen(false)}
        onOpenBuy={() => setBuyModalOpen(true)}
      />

      <ResearchArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onSelectArticle={(article) => setSelectedArticle(article)}
      />

      <CorporateEnquiryModal
        isOpen={corporateModalOpen}
        onClose={() => setCorporateModalOpen(false)}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
