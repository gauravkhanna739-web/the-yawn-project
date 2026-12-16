import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  BOOK_DETAILS,
  BRAND_CONTACT,
  getWhatsAppUrl,
  PUBLISHER_LINKS,
  RESEARCH_ARTICLES,
  type ResearchArticle,
} from '../content/siteContent';
import { ResearchDiagramSvg } from './ResearchDiagramSvg';

interface ModalBackdropProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

const ModalBackdrop: React.FC<ModalBackdropProps> = ({
  isOpen,
  onClose,
  titleId,
  maxWidthClass = 'max-w-3xl',
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidthClass} bg-white text-[#111820] border border-[#EDEAE5] shadow-2xl my-auto max-h-[90vh] overflow-y-auto`}
      >
        {children}
      </div>
    </div>
  );
};

/* 1. Publisher Purchase Modal */
export const PublisherPurchaseModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onJumpToPreLaunch: () => void;
}> = ({ isOpen, onClose, onJumpToPreLaunch }) => {
  const [selectedFormat, setSelectedFormat] = useState<string>('Hardcover');

  return (
    <ModalBackdrop isOpen={isOpen} onClose={onClose} titleId="buy-book-title" maxWidthClass="max-w-2xl">
      <div className="bg-[#07151D] text-white px-7 py-6 flex items-start justify-between gap-4 border-b border-[#F04B0A]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF650D]">
            Official Publishing Channels
          </p>
          <h3 id="buy-book-title" className="mt-1 font-serif text-2xl font-semibold text-white">
            Acquire THE YAWN
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="h-10 w-10 flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="p-7 sm:p-8">
        <p className="text-sm text-[#4A535C] leading-relaxed">
          THE YAWN — <em>Why Performance Is Contagious</em> is distributed through official Indian
          and international publishing partners rather than a direct storefront. Select your preferred
          format and distribution channel below.
        </p>

        {/* Format Selector */}
        <div className="mt-6">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#777777] mb-3">
            Select Edition Format
          </p>
          <div className="grid grid-cols-3 gap-2">
            {BOOK_DETAILS.formats.map((format) => (
              <button
                key={format}
                type="button"
                onClick={() => setSelectedFormat(format)}
                className={`py-2.5 px-3 text-xs font-semibold tracking-[0.08em] uppercase border transition-colors cursor-pointer ${
                  selectedFormat === format
                    ? 'bg-[#07151D] text-white border-[#07151D]'
                    : 'bg-[#FAF9F6] text-[#111820] border-[#DED8CE] hover:border-[#F04B0A]'
                }`}
              >
                {format}
              </button>
            ))}
          </div>
        </div>

        {/* Distribution Channels */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[PUBLISHER_LINKS.india, PUBLISHER_LINKS.international].map((channel) => (
            <div
              key={channel.label}
              className="p-5 bg-[#FAF9F6] border border-[#EDEAE5] flex flex-col justify-between"
            >
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#07151D]">
                  {channel.label}
                </h4>
                <p className="mt-2 text-xs text-[#4A535C] leading-relaxed">
                  {channel.description}
                </p>
                <p className="mt-3 text-[11px] font-medium text-[#F04B0A]">
                  Selected: {selectedFormat}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#EDEAE5]">
                {channel.isExternalLive ? (
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-orange-brand-gradient px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white"
                  >
                    <span>Proceed to Publisher</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToPreLaunch();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#07151D] hover:bg-[#111820] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors cursor-pointer"
                  >
                    <span>Notify on Release</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#777777] leading-relaxed">
          For institutional bulk orders or corporate reading programmes, write to{' '}
          <a href={`mailto:${BRAND_CONTACT.email}`} className="text-[#F04B0A] underline">
            {BRAND_CONTACT.email}
          </a>
          .
        </p>
      </div>
    </ModalBackdrop>
  );
};

/* 2. Discover Book Concept & Chapters Modal */
export const DiscoverBookModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onOpenBuy: () => void;
}> = ({ isOpen, onClose, onOpenBuy }) => {
  return (
    <ModalBackdrop isOpen={isOpen} onClose={onClose} titleId="discover-book-title" maxWidthClass="max-w-3xl">
      <div className="bg-[#07151D] text-white px-7 py-6 flex items-start justify-between gap-4 border-b border-[#F04B0A]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF650D]">
            Book Architecture &amp; Themes
          </p>
          <h3 id="discover-book-title" className="mt-1 font-serif text-2xl font-semibold text-white">
            THE YAWN — Why Performance Is Contagious
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="h-10 w-10 flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="p-7 sm:p-9">
        <p className="text-base text-[#3D464F] leading-relaxed">{BOOK_DETAILS.overview}</p>

        <div className="mt-7 divide-y divide-[#EDEAE5] border-t border-b border-[#EDEAE5]">
          {BOOK_DETAILS.chapterArchitecture.map((chapter) => (
            <div key={chapter.part} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
              <div className="sm:col-span-3">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F04B0A]">
                  {chapter.part}
                </span>
              </div>
              <div className="sm:col-span-9">
                <h4 className="font-serif text-lg font-semibold text-[#07151D]">{chapter.title}</h4>
                <p className="mt-1.5 text-sm text-[#4A535C] leading-relaxed">{chapter.summary}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[#777777]">
            Formats: {BOOK_DETAILS.formats.join(' · ')}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBuy();
            }}
            className="inline-flex items-center gap-2 bg-orange-brand-gradient px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white cursor-pointer"
          >
            <span>Buy the Book</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* 3. Research Article Reader Modal */
export const ResearchArticleModal: React.FC<{
  article: ResearchArticle | null;
  onClose: () => void;
  onSelectArticle: (article: ResearchArticle) => void;
}> = ({ article, onClose, onSelectArticle }) => {
  const related = article
    ? RESEARCH_ARTICLES.filter((item) => article.relatedIds.includes(item.id))
    : [];

  return (
    <ModalBackdrop
      isOpen={Boolean(article)}
      onClose={onClose}
      titleId="article-reader-title"
      maxWidthClass="max-w-4xl"
    >
      {article && (
        <div>
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-7 py-4 border-b border-[#EDEAE5] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#777777] truncate">
              <span className="font-semibold text-[#F04B0A]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article reader"
              className="h-9 w-9 flex items-center justify-center text-[#111820] hover:text-[#F04B0A] cursor-pointer shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-7 sm:p-11">
            <h2
              id="article-reader-title"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#07151D] leading-tight"
            >
              {article.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4A535C] leading-relaxed">
              {article.subtitle}
            </p>
            <p className="mt-4 text-xs font-medium tracking-[0.14em] uppercase text-[#777777]">
              By {article.author}
            </p>

            {/* Featured Figure */}
            <figure className="my-8">
              <div className="aspect-[16/8] w-full overflow-hidden border border-[#EDEAE5]">
                <ResearchDiagramSvg type={article.diagramType} />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#777777]">
                {article.figureCaption}
              </figcaption>
            </figure>

            {/* Asymmetric Editorial Reading Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 space-y-5 text-[16px] text-[#2A323A] leading-[1.8]">
                {article.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#07151D]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <aside className="lg:col-span-4 space-y-6">
                <div className="p-6 bg-[#FAF9F6] border border-[#EDEAE5]">
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F04B0A] mb-2">
                    Research Margin Note
                  </p>
                  <p className="text-sm text-[#3D464F] leading-relaxed">{article.marginNote}</p>
                </div>

                <div className="p-6 bg-[#07151D] text-white">
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF650D] mb-2">
                    Project Y
                  </p>
                  <p className="text-xs text-white/75 leading-relaxed mb-4">
                    Follow ongoing executive research notes and reflections from Project Y on
                    LinkedIn.
                  </p>
                  <a
                    href={BRAND_CONTACT.projectYLinkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-white hover:text-[#FF650D]"
                  >
                    <span>Visit Project Y</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </aside>
            </div>

            {/* Related Insights */}
            {related.length > 0 && (
              <div className="mt-12 pt-8 border-t border-[#EDEAE5]">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#777777] mb-5">
                  Related Insights
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {related.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectArticle(item)}
                      className="text-left p-5 bg-[#FAF9F6] border border-[#EDEAE5] hover:border-[#F04B0A] transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-medium text-[#F04B0A]">{item.category}</span>
                      <h4 className="mt-1.5 font-serif text-lg font-semibold text-[#07151D]">
                        {item.title}
                      </h4>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </ModalBackdrop>
  );
};

/* 4. Corporate Training Enquiry Modal */
export const CorporateEnquiryModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    fullName: '',
    organisation: '',
    designation: '',
    businessEmail: '',
    contactNumber: '',
    industry: '',
    employeeCount: '',
    trainingRequirements: '',
    message: '',
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/corporate-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        setErrorMsg(data.message || 'Unable to submit enquiry. Please check all required fields.');
      } else {
        setSuccessMsg(
          data.message ||
            'Your corporate training discussion request has been sent to info@theyawnseries.com.',
        );
        setForm({
          fullName: '',
          organisation: '',
          designation: '',
          businessEmail: '',
          contactNumber: '',
          industry: '',
          employeeCount: '',
          trainingRequirements: '',
          message: '',
          website: '',
        });
      }
    } catch {
      setErrorMsg('Network issue while submitting. You may also reach us directly via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalBackdrop isOpen={isOpen} onClose={onClose} titleId="corp-enquiry-title" maxWidthClass="max-w-2xl">
      <div className="bg-[#07151D] text-white px-7 py-6 flex items-start justify-between gap-4 border-b border-[#F04B0A]">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF650D]">
            Corporate Leadership Enquiry
          </p>
          <h3 id="corp-enquiry-title" className="mt-1 font-serif text-2xl font-semibold text-white">
            Discuss Corporate Training
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close corporate enquiry form"
          className="h-10 w-10 flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="p-7 sm:p-8">
        {successMsg ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="h-12 w-12 text-[#F04B0A] mx-auto mb-4" />
            <h4 className="font-serif text-2xl font-semibold text-[#07151D]">
              Discussion Request Received
            </h4>
            <p className="mt-3 text-sm text-[#4A535C] max-w-md mx-auto leading-relaxed">
              {successMsg}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={getWhatsAppUrl(
                  'Hello, I just submitted a Corporate Training enquiry for THE YAWN SERIES.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#07151D] px-5 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Connect on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSuccessMsg('');
                  onClose();
                }}
                className="border border-[#DED8CE] px-5 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-[#111820] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-[#777777] leading-relaxed">
              Our Leadership Training Program is currently in development. Share your organisation&rsquo;s
              priorities below to initiate an early leadership dialogue.
            </p>

            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {errorMsg && (
              <div className="p-3.5 bg-[#D93608]/10 border border-[#D93608]/40 text-xs font-medium text-[#D93608]">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#111820] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111820] mb-1.5">
                  Company / Organisation *
                </label>
                <input
                  type="text"
                  required
                  value={form.organisation}
                  onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                  placeholder="Organisation name"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111820] mb-1.5">
                  Designation *
                </label>
                <input
                  type="text"
                  required
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                  placeholder="e.g., CHRO, VP HR, CEO"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111820] mb-1.5">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.businessEmail}
                  onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                  placeholder="name@company.com"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111820] mb-1.5">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.contactNumber}
                  onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                  placeholder="+91 ..."
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111820] mb-1.5">
                  Industry *
                </label>
                <input
                  type="text"
                  required
                  value={form.industry}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                  placeholder="e.g., Retail, Manufacturing, Engineering"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111820] mb-1.5">
                  Number of Employees (Optional)
                </label>
                <input
                  type="text"
                  value={form.employeeCount}
                  onChange={(e) => setForm({ ...form, employeeCount: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                  placeholder="e.g., 250–1,000"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111820] mb-1.5">
                  Training Requirements *
                </label>
                <input
                  type="text"
                  required
                  value={form.trainingRequirements}
                  onChange={(e) => setForm({ ...form, trainingRequirements: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                  placeholder="e.g., Senior Leadership, Culture Alignment"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111820] mb-1.5">Message *</label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                placeholder="Share your leadership goals, team context, and timeline..."
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <a
                href={getWhatsAppUrl(
                  'Hello, I would like to discuss corporate leadership training with THE YAWN SERIES.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#07151D] hover:text-[#F04B0A]"
              >
                <MessageCircle className="h-4 w-4 text-[#F04B0A]" />
                <span>Or message via WhatsApp</span>
              </a>

              <button
                type="submit"
                disabled={submitting}
                className="bg-orange-brand-gradient px-7 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Request a Discussion'}
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalBackdrop>
  );
};

/* 5. Legal Information Modal (Privacy Policy / Terms & Conditions) */
export const LegalModal: React.FC<{
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}> = ({ type, onClose }) => {
  return (
    <ModalBackdrop
      isOpen={Boolean(type)}
      onClose={onClose}
      titleId="legal-modal-title"
      maxWidthClass="max-w-2xl"
    >
      {type && (
        <div>
          <div className="bg-[#07151D] text-white px-7 py-5 flex items-center justify-between border-b border-[#F04B0A]">
            <h3 id="legal-modal-title" className="font-serif text-xl font-semibold">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal notice"
              className="h-9 w-9 flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="p-7 text-sm text-[#3D464F] leading-relaxed space-y-4">
            {type === 'privacy' ? (
              <>
                <p>
                  <strong>THE YAWN SERIES</strong> respects your privacy and collects personal
                  information—such as your name, email address, contact number, and organisation
                  details—strictly when voluntarily submitted through our pre-launch notification,
                  corporate training, or contact enquiry forms.
                </p>
                <p>
                  Submitted details are used solely to respond to your enquiries, deliver requested
                  book launch notifications, or communicate regarding leadership programmes and
                  research publications. We do not sell, rent, or trade your personal information to
                  third parties.
                </p>
                <p>
                  To update or remove your subscription record at any time, write to{' '}
                  <a href={`mailto:${BRAND_CONTACT.email}`} className="text-[#F04B0A] underline">
                    {BRAND_CONTACT.email}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  All written essays, research concepts, framework models, and brand materials
                  presented on <strong>theyawnseries.com</strong> are the intellectual property of
                  THE YAWN SERIES and Sujesh Maruthinthotathil unless otherwise noted.
                </p>
                <p>
                  References to forthcoming editions, external publisher channels, and corporate
                  training programmes currently in development are provided for informational
                  purposes and may evolve ahead of official publication dates.
                </p>
                <p>
                  For media, speaking, or licensing permissions, please contact{' '}
                  <a href={`mailto:${BRAND_CONTACT.email}`} className="text-[#F04B0A] underline">
                    {BRAND_CONTACT.email}
                  </a>
                  .
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </ModalBackdrop>
  );
};
