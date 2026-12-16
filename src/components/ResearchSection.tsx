import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BRAND_CONTACT,
  LEADERSHIP_QUOTATIONS,
  RESEARCH_ARTICLES,
  type ResearchArticle,
} from '../content/siteContent';
import { ResearchDiagramSvg } from './ResearchDiagramSvg';

interface ResearchSectionProps {
  onSelectArticle: (article: ResearchArticle) => void;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({ onSelectArticle }) => {
  return (
    <section id="research" className="bg-[#FAF9F6] text-[#111820] py-20 lg:py-28 border-b border-[#EDEAE5]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section 5 Top: Research Introduction & Project Y */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-16 border-b border-[#EDEAE5]">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-3">
              Research &amp; Leadership Inquiry
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#07151D] leading-[1.15]">
              Behind the ideas. The research.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#3D464F] leading-relaxed max-w-xl">
              &ldquo;THE YAWN is built on original research and conversations with business leaders,
              exploring the relationship between people, behaviour, environments and organisational
              performance.&rdquo;
            </p>
          </div>

          {/* Project Y Spotlight */}
          <div className="lg:col-span-6 bg-white border border-[#EDEAE5] p-8 sm:p-10">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F04B0A]">
                Project Y · Research Initiative
              </span>
              <span className="h-[2px] w-10 bg-[#F04B0A]" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#07151D]">
              Conversations on What Really Drives Performance
            </h3>
            <p className="mt-3 text-[15px] text-[#4A535C] leading-relaxed">
              Project Y brings together structured leadership inquiry and first-hand executive
              perspectives across industries—examining how everyday habits, accountability norms,
              and workplace conditions enable teams to excel.
            </p>
            <div className="mt-6 pt-5 border-t border-[#EDEAE5] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#777777]">
                Original research foundation for THE YAWN SERIES
              </span>
              <a
                href={BRAND_CONTACT.projectYLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#07151D] hover:text-[#F04B0A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Project Y on LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Leadership Quotations Band */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 border-b border-[#EDEAE5]">
          {LEADERSHIP_QUOTATIONS.map((item, idx) => (
            <blockquote key={idx} className="py-2">
              <p className="font-serif text-xl sm:text-2xl italic text-[#07151D] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-3 text-xs font-medium tracking-[0.14em] uppercase text-[#777777]">
                {item.attribution}
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Editorial Insights / Articles Grid */}
        <div id="insights" className="pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#F04B0A] mb-2">
                Research Essays &amp; Perspectives
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#07151D]">
                Selected Executive Insights
              </h3>
            </div>
            <p className="text-sm text-[#777777] max-w-md">
              Select an essay below to read the full monograph, figure notes, and related insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RESEARCH_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group bg-white border border-[#EDEAE5] flex flex-col justify-between transition-colors hover:border-[#F04B0A]/60"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="block w-full aspect-[16/10] overflow-hidden bg-[#07151D] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F04B0A]"
                    aria-label={`Read article: ${article.title}`}
                  >
                    <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                      <ResearchDiagramSvg type={article.diagramType} />
                    </div>
                  </button>

                  <div className="p-7">
                    {/* Unboxed clean metadata with typographic separators */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#777777] mb-3">
                      <span className="font-medium text-[#F04B0A]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h4 className="font-serif text-xl font-semibold text-[#07151D] leading-snug group-hover:text-[#D93608] transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="text-left cursor-pointer"
                      >
                        {article.title}
                      </button>
                    </h4>

                    <p className="mt-3 text-sm text-[#4A535C] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-6 pt-4 border-t border-[#EDEAE5] flex items-center justify-between">
                  <span className="text-xs text-[#777777] truncate max-w-[170px]">
                    {article.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#07151D] hover:text-[#F04B0A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Read Essay</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
