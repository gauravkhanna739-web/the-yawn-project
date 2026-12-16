import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  BRAND_CONTACT,
  ENQUIRY_CATEGORIES,
  FAQ_ITEMS,
  getWhatsAppUrl,
} from '../content/siteContent';

interface LaunchFaqContactFooterProps {
  selectedBookInterest: string;
  onClearBookInterest: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onOpenCorporateEnquiry: () => void;
  onOpenBuyBook: () => void;
}

export const LaunchFaqContactFooter: React.FC<LaunchFaqContactFooterProps> = ({
  selectedBookInterest,
  onClearBookInterest,
  onOpenLegal,
  onOpenCorporateEnquiry,
  onOpenBuyBook,
}) => {
  // Pre-Launch Notification state
  const [subName, setSubName] = useState('');
  const [subEmail, setSubEmail] = useState('');
  const [subConsent, setSubConsent] = useState(false);
  const [subHoneypot, setSubHoneypot] = useState('');
  const [subSubmitting, setSubSubmitting] = useState(false);
  const [subStatus, setSubStatus] = useState<'idle' | 'success' | 'duplicate' | 'error'>('idle');
  const [subMessage, setSubMessage] = useState('');

  // FAQ state
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    enquiryType: 'Book Enquiry',
    message: '',
    website: '',
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactStatus, setContactStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [contactFeedback, setContactFeedback] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubStatus('idle');
    setSubMessage('');
    setSubSubmitting(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: subName,
          email: subEmail,
          consent: subConsent,
          interest: selectedBookInterest || 'Book 01 — THE YAWN',
          website: subHoneypot,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        status?: string;
        message?: string;
      };
      if (!response.ok || !data.ok) {
        setSubStatus('error');
        setSubMessage(data.message || 'Unable to register right now. Please try again.');
      } else if (data.status === 'already_subscribed') {
        setSubStatus('duplicate');
        setSubMessage(data.message || 'This email address is already registered.');
      } else {
        setSubStatus('success');
        setSubMessage(
          data.message || 'Thank you. You are registered for THE YAWN SERIES updates.',
        );
        setSubName('');
        setSubEmail('');
        setSubConsent(false);
      }
    } catch {
      setSubStatus('error');
      setSubMessage('Network error while subscribing. Please try again.');
    } finally {
      setSubSubmitting(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus('idle');
    setContactFeedback('');
    setContactSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        setContactStatus('error');
        setContactFeedback(data.message || 'Please check the form fields and try again.');
      } else {
        setContactStatus('success');
        setContactFeedback(
          data.message || 'Thank you. Your enquiry has been sent to info@theyawnseries.com.',
        );
        setContactForm({
          name: '',
          email: '',
          phone: '',
          subject: '',
          enquiryType: 'Book Enquiry',
          message: '',
          website: '',
        });
      }
    } catch {
      setContactStatus('error');
      setContactFeedback('Unable to send enquiry right now. Please connect via WhatsApp or email.');
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <>
      {/* Section 10: Pre-Launch Notification */}
      <section
        id="pre-launch"
        className="relative bg-[#07151D] text-white py-20 lg:py-28 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 60% at 50% 0%, rgba(240,75,10,0.16) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[920px] px-6 lg:px-10 text-center">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#FF650D] mb-3">
            Pre-Launch Notification
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white leading-[1.15]">
            Be among the first to explore THE YAWN.
          </h2>
          <p className="mt-4 text-base text-white/75 max-w-xl mx-auto leading-relaxed">
            &ldquo;Register your interest to receive updates about the book, its launch and
            upcoming developments from THE YAWN SERIES.&rdquo;
          </p>

          {selectedBookInterest && (
            <div className="mt-5 inline-flex items-center gap-3 text-xs text-[#FF650D] border border-[#FF650D]/40 px-4 py-1.5">
              <span>Registering interest for: {selectedBookInterest}</span>
              <button
                type="button"
                onClick={onClearBookInterest}
                className="text-white/70 hover:text-white underline cursor-pointer"
              >
                Reset
              </button>
            </div>
          )}

          <form
            onSubmit={handleNewsletterSubmit}
            className="mt-10 bg-[#111820] border border-white/10 p-7 sm:p-10 text-left"
          >
            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={subHoneypot}
              onChange={(e) => setSubHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="sub-name" className="block text-xs font-medium text-white/85 mb-2">
                  Full Name *
                </label>
                <input
                  id="sub-name"
                  type="text"
                  required
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 text-sm bg-[#07151D] border border-white/15 text-white placeholder:text-white/40 focus:border-[#FF650D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="sub-email" className="block text-xs font-medium text-white/85 mb-2">
                  Email Address *
                </label>
                <input
                  id="sub-email"
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="you@organisation.com"
                  className="w-full px-4 py-3 text-sm bg-[#07151D] border border-white/15 text-white placeholder:text-white/40 focus:border-[#FF650D] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <label className="flex items-start gap-3 text-xs text-white/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={subConsent}
                  onChange={(e) => setSubConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#F04B0A]"
                />
                <span>
                  I agree to receive book launch and series updates from THE YAWN SERIES in
                  accordance with the{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="text-[#FF650D] underline cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={subSubmitting}
                className="bg-orange-brand-gradient px-8 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:brightness-110 disabled:opacity-60 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {subSubmitting ? 'Registering...' : 'Notify Me'}
              </button>
            </div>

            {subStatus !== 'idle' && (
              <div
                role="status"
                className={`mt-5 p-4 text-xs leading-relaxed border ${
                  subStatus === 'error'
                    ? 'bg-[#D93608]/15 border-[#D93608]/50 text-[#FF8A5C]'
                    : 'bg-white/[0.04] border-[#FF650D]/50 text-white'
                }`}
              >
                {subMessage}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Section 11: Frequently Asked Questions */}
      <section id="faq" className="bg-[#FAF9F6] text-[#111820] py-20 lg:py-28 border-b border-[#EDEAE5]">
        <div className="mx-auto max-w-[960px] px-6 lg:px-10">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-3">
              Questions &amp; Answers
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#07151D]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#DED8CE] border-t border-b border-[#DED8CE]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs font-semibold tracking-[0.16em] text-[#F04B0A] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-lg sm:text-xl font-medium text-[#07151D] group-hover:text-[#D93608] transition-colors">
                        {item.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#777777] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#F04B0A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-6 pl-9 pr-4 text-[15px] text-[#4A535C] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 12: Contact Section */}
      <section id="contact" className="bg-white text-[#111820] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-3">
                Get in Touch
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#07151D] leading-[1.15]">
                Let&rsquo;s start a conversation.
              </h2>
              <p className="mt-4 text-base text-[#4A535C] leading-relaxed">
                For book enquiries, corporate leadership discussions, media requests, or research
                collaboration, reach our desk directly.
              </p>

              <div className="mt-9 space-y-6 border-t border-[#EDEAE5] pt-8">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#777777]">
                    Publishing &amp; Advisory Desk
                  </p>
                  <p className="mt-1 font-serif text-lg font-semibold text-[#07151D]">
                    {BRAND_CONTACT.brandName}
                  </p>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-[#F04B0A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#777777]">Email</p>
                    <a
                      href={`mailto:${BRAND_CONTACT.email}`}
                      className="text-sm font-medium text-[#07151D] hover:text-[#F04B0A]"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-4 w-4 text-[#F04B0A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#777777]">Phone &amp; WhatsApp</p>
                    <a
                      href={BRAND_CONTACT.phoneHref}
                      className="text-sm font-medium text-[#07151D] hover:text-[#F04B0A]"
                    >
                      {BRAND_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-[#F04B0A] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#777777]">Location</p>
                    <p className="text-sm font-medium text-[#07151D]">{BRAND_CONTACT.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#07151D] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white hover:bg-[#111820] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#FF650D]" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 bg-[#FAF9F6] border border-[#EDEAE5] p-7 sm:p-10">
              {contactStatus === 'success' ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#F04B0A] mx-auto mb-4" />
                  <h3 className="font-serif text-2xl font-semibold text-[#07151D]">
                    Enquiry Sent
                  </h3>
                  <p className="mt-3 text-sm text-[#4A535C] max-w-md mx-auto leading-relaxed">
                    {contactFeedback}
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setContactStatus('idle')}
                      className="bg-[#07151D] px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#DED8CE] bg-white px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#07151D]"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="website"
                    value={contactForm.website}
                    onChange={(e) => setContactForm({ ...contactForm, website: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {contactStatus === 'error' && (
                    <div className="p-3.5 bg-[#D93608]/10 border border-[#D93608]/40 text-xs font-medium text-[#D93608]">
                      {contactFeedback}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-medium text-[#111820] mb-1.5">
                        Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-white border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-email" className="block text-xs font-medium text-[#111820] mb-1.5">
                        Email *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 text-sm bg-white border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-medium text-[#111820] mb-1.5">
                        Phone
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="w-full px-4 py-3 text-sm bg-white border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="c-type" className="block text-xs font-medium text-[#111820] mb-1.5">
                        Enquiry Type *
                      </label>
                      <select
                        id="c-type"
                        value={contactForm.enquiryType}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, enquiryType: e.target.value })
                        }
                        className="w-full px-4 py-3 text-sm bg-white border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                      >
                        {ENQUIRY_CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-medium text-[#111820] mb-1.5">
                      Subject *
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      required
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      placeholder="How can we assist you?"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-xs font-medium text-[#111820] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 text-sm bg-white border border-[#DED8CE] focus:border-[#F04B0A] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#777777]">
                      Notifications are delivered to {BRAND_CONTACT.email}.
                    </span>
                    <button
                      type="submit"
                      disabled={contactSubmitting}
                      className="inline-flex items-center gap-2 bg-orange-brand-gradient px-8 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:brightness-110 disabled:opacity-60 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{contactSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sophisticated Dark Footer */}
      <footer className="bg-[#07151D] text-white border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Intro */}
            <div className="md:col-span-5">
              <BrandLogo variant="light" compact />
              <p className="mt-5 text-sm font-medium text-[#FF650D]">{BRAND_CONTACT.tagline}</p>
              <p className="mt-3 text-sm text-white/65 leading-relaxed max-w-sm">
                A research-driven international leadership publishing and organisational behaviour
                platform dedicated to understanding how people, behaviour, and workplace
                environments shape performance.
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#the-book" className="hover:text-white transition-colors">
                    The Book
                  </a>
                </li>
                <li>
                  <a href="#research" className="hover:text-white transition-colors">
                    The Research
                  </a>
                </li>
                <li>
                  <a href="#series" className="hover:text-white transition-colors">
                    The Series
                  </a>
                </li>
                <li>
                  <a href="#author" className="hover:text-white transition-colors">
                    About the Author
                  </a>
                </li>
              </ul>
            </div>

            {/* Publishing & Organisations */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-4">
                Initiatives
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={onOpenBuyBook}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Buy THE YAWN
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCorporateEnquiry}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Corporate Training
                  </button>
                </li>
                <li>
                  <a href="#insights" className="hover:text-white transition-colors">
                    Research &amp; Insights
                  </a>
                </li>
                <li>
                  <a href="#pre-launch" className="hover:text-white transition-colors">
                    Launch Alerts
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50 mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <a href={`mailto:${BRAND_CONTACT.email}`} className="hover:text-white">
                    {BRAND_CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={BRAND_CONTACT.phoneHref} className="hover:text-white">
                    {BRAND_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>{BRAND_CONTACT.location}</li>
                <li className="pt-1">
                  <a
                    href={BRAND_CONTACT.authorLinkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FF650D] hover:text-white transition-colors"
                  >
                    <span>Author LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>&copy; 2027 THE YAWN SERIES. All Rights Reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Action */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with THE YAWN SERIES"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 bg-[#07151D] text-white border border-[#FF650D]/70 px-4 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase shadow-xl hover:bg-[#111820] hover:border-[#FF650D] transition-colors whitespace-nowrap shrink-0"
      >
        <MessageCircle className="h-4 w-4 text-[#FF650D]" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
};
