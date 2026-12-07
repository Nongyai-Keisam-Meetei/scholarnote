'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Highlighter,
  Maximize2,
  Minus,
  Plus,
} from 'lucide-react';
import { AppShell } from './AppShell';
import { useScholar } from './ScholarProvider';
import { triggerFileDownload } from '@/lib/scholar-data';

const PAGE_TITLES = [
  { num: 1, code: '01', label: 'Laplace Definition' },
  { num: 2, code: '02', label: 'Linearity & Shifting' },
  { num: 3, code: '03', label: 'Derivatives & ODEs' },
  { num: 4, code: '04', label: 'Convolution Theorem' },
  { num: 5, code: '05', label: 'Worked RLC Example' },
  { num: 6, code: '06', label: 'Practice Problem Set' },
];

export function PdfViewerView() {
  const { showToast } = useScholar();
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [highlightOn, setHighlightOn] = useState(false);
  const [highlightedBlocks, setHighlightedBlocks] = useState<
    Record<string, boolean>
  >({});

  const totalPages = PAGE_TITLES.length;

  const goToPage = (num: number) => {
    setCurrentPage(Math.max(1, Math.min(totalPages, num)));
  };

  const adjustZoom = (delta: number) => {
    setZoom((z) => Math.max(70, Math.min(130, z + delta)));
  };

  const resetZoom = () => setZoom(100);

  const toggleBlockHighlight = (blockId: string) => {
    if (!highlightOn) return;
    setHighlightedBlocks((prev) => ({
      ...prev,
      [blockId]: !prev[blockId],
    }));
  };

  const hlClass = (blockId: string) =>
    `${highlightOn ? 'cursor-pointer hover:bg-pale-sky/50 transition-colors rounded px-1 -mx-1' : ''} ${
      highlightedBlocks[blockId] ? 'bg-pale-sky/80 rounded px-1 -mx-1' : ''
    }`;

  const handleDownload = () => {
    triggerFileDownload(
      'MA1102_Laplace_Notes.pdf',
      `MA1102 — Week 9: Laplace Transforms & Convolution
Uploaded by Priya N. · Fall '26

1. The Unilateral Laplace Transform
L{f(t)} = F(s) = ∫_0^∞ e^(-st) f(t) dt, Re(s) > σ_0

2. Linearity & Frequency Shifting
L{a f(t) + b g(t)} = a F(s) + b G(s)
L{e^(at) f(t)} = F(s - a)

3. Derivatives & Initial Conditions
L{f'(t)} = s F(s) - f(0)
L{f''(t)} = s^2 F(s) - s f(0) - f'(0)

4. The Convolution Theorem
(f * g)(t) = ∫_0^t f(τ) g(t - τ) dτ <=> F(s) G(s)

5. Worked RLC Circuit Example
I(s) = (1 / s) / (R + sL + 1/(sC)) = 1 / (L s^2 + R s + 1/C)

6. Practice Problem Set
1. Solve y'' + 4y' + 3y = e^(-t) with y(0) = 0, y'(0) = 1.
2. Compute the convolution (t * sin(2t)) using the s-domain product.`
    );
    showToast('Downloading MA1102_Laplace_Notes.pdf...');
  };

  return (
    <AppShell activeNav="subject-notes" showSidebarWidgets={false}>
      {/* Contextual Detail Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant pb-5">
        <div className="flex items-start gap-3 min-w-0">
          <Link
            href="/subject-notes"
            aria-label="Back to Subject Notes"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low shrink-0 mt-0.5 transition-colors duration-100"
          >
            <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          </Link>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-label-sm px-2 py-0.5 rounded-sm bg-pale-sky text-light-on-secondary-container">
                MA1102
              </span>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                Class Notes · 2.4 MB · Public Cohort PDF
              </span>
            </div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Week 9: Laplace Transforms &amp; Convolution
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-100 whitespace-nowrap"
          >
            <Download className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="font-label text-label-lg">Download PDF</span>
          </button>
        </div>
      </header>

      {/* PDF Viewer Toolbar */}
      <section
        aria-label="PDF viewer controls"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded px-4 py-2.5 flex flex-wrap items-center justify-between gap-4"
      >
        {/* Page Navigation */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage <= 1}
            aria-label="Previous page"
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
          <span className="font-mono text-label-md text-light-on-surface tabular-nums px-2 whitespace-nowrap">
            Page {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage >= totalPages}
            aria-label="Next page"
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-40 transition-colors"
          >
            <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => adjustZoom(-10)}
            disabled={zoom <= 70}
            aria-label="Zoom out"
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-40 transition-colors"
          >
            <Minus className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
          <span className="font-mono text-label-md text-light-on-surface tabular-nums w-12 text-center">
            {zoom}%
          </span>
          <button
            type="button"
            onClick={() => adjustZoom(10)}
            disabled={zoom >= 130}
            aria-label="Zoom in"
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-40 transition-colors"
          >
            <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* Document Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const next = !highlightOn;
              setHighlightOn(next);
              showToast(
                next
                  ? 'Highlight mode enabled — click any paragraph to highlight'
                  : 'Highlight mode off'
              );
            }}
            className={
              highlightOn
                ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-pale-sky border border-light-primary text-label-md font-label text-light-primary whitespace-nowrap transition-colors'
                : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant text-label-md font-label text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap transition-colors'
            }
          >
            <Highlighter className="w-4 h-4" aria-hidden="true" />
            <span>Highlight</span>
          </button>
          <button
            type="button"
            onClick={resetZoom}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant text-label-md font-label text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
          >
            <Maximize2 className="w-4 h-4" aria-hidden="true" />
            <span>Fit page</span>
          </button>
        </div>
      </section>

      {/* PDF Workspace: Outline Rail + Rendered Paper Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Page Outline */}
        <aside
          aria-label="Document pages"
          className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
            <h2 className="font-headline text-title-md text-light-on-surface">
              Pages
            </h2>
            <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
              {totalPages} total
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            {PAGE_TITLES.map((p) => {
              const active = p.num === currentPage;
              return (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => goToPage(p.num)}
                  className={`w-full text-left px-3 py-2 rounded flex items-center gap-2.5 transition-colors duration-100 ${
                    active
                      ? 'bg-light-secondary-container text-light-primary'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <span
                    className={`font-mono text-label-sm tabular-nums ${
                      active
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {p.code}
                  </span>
                  <span className="font-label text-label-md truncate">
                    {p.label}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: PDF Paper Stage */}
        <section
          aria-label="PDF document page"
          className="lg:col-span-9 bg-light-surface-container-low border border-light-outline-variant rounded p-6 lg:p-8 flex justify-center overflow-x-auto min-h-[540px]"
        >
          <article
            style={{ transform: `scale(${zoom / 100})` }}
            className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded p-8 flex flex-col gap-6 transition-transform duration-100 origin-top self-start"
          >
            {/* Running Header */}
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                MA1102 · ENGINEERING MATHEMATICS II
              </span>
              <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                PAGE {currentPage} OF {totalPages}
              </span>
            </div>

            {/* Dynamic Page Content */}
            {currentPage === 1 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm text-light-secondary">
                    SECTION 9.1 · INTEGRAL TRANSFORMS
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    1. The Unilateral Laplace Transform
                  </h2>
                </div>

                <p
                  onClick={() => toggleBlockHighlight('p1-intro')}
                  className={`font-body text-body-md text-light-on-surface leading-relaxed text-pretty ${hlClass('p1-intro')}`}
                >
                  The Laplace transform converts a time-domain function{' '}
                  <span className="font-mono">f(t)</span> defined for{' '}
                  <span className="font-mono">t ≥ 0</span> into a complex
                  frequency-domain function{' '}
                  <span className="font-mono">F(s)</span>, turning linear
                  differential equations with constant coefficients into
                  algebraic equations.
                </p>

                <div
                  onClick={() => toggleBlockHighlight('p1-eq')}
                  className={`bg-light-surface-container-low border border-light-outline-variant rounded p-4 font-mono text-mono-md text-light-on-surface ${
                    highlightOn ? 'cursor-pointer' : ''
                  } ${highlightedBlocks['p1-eq'] ? 'bg-pale-sky border-light-secondary' : ''}`}
                >
                  L&#123;f(t)&#125; = F(s) = ∫<sub>0</sub>
                  <sup>∞</sup> e<sup>-st</sup> f(t) dt, &nbsp;&nbsp; Re(s) &gt;
                  σ<sub>0</sub>
                </div>

                <div className="bg-pale-sky/50 border border-light-outline-variant rounded p-4 flex flex-col gap-1.5">
                  <div className="font-label text-label-md text-light-on-surface">
                    Peer Study Tip (Priya N.)
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Always check exponential order before integrating. For
                    piecewise inputs like square waves or impulses, split the
                    integral at each discontinuity or apply the unit step{' '}
                    <span className="font-mono">u(t - a)</span>.
                  </p>
                </div>

                <div className="border border-light-outline-variant rounded overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                        <th className="py-2 px-3 font-mono text-label-sm text-light-on-surface-variant">
                          Time Domain f(t)
                        </th>
                        <th className="py-2 px-3 font-mono text-label-sm text-light-on-surface-variant">
                          s-Domain F(s)
                        </th>
                        <th className="py-2 px-3 font-mono text-label-sm text-light-on-surface-variant">
                          ROC
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant font-mono text-label-sm">
                      <tr>
                        <td className="py-2 px-3 text-light-on-surface">
                          1 (unit step)
                        </td>
                        <td className="py-2 px-3 text-light-on-surface">
                          1 / s
                        </td>
                        <td className="py-2 px-3 text-light-on-surface-variant">
                          Re(s) &gt; 0
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 text-light-on-surface">
                          e<sup>at</sup>
                        </td>
                        <td className="py-2 px-3 text-light-on-surface">
                          1 / (s - a)
                        </td>
                        <td className="py-2 px-3 text-light-on-surface-variant">
                          Re(s) &gt; a
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 text-light-on-surface">
                          sin(ωt)
                        </td>
                        <td className="py-2 px-3 text-light-on-surface">
                          ω / (s<sup>2</sup> + ω<sup>2</sup>)
                        </td>
                        <td className="py-2 px-3 text-light-on-surface-variant">
                          Re(s) &gt; 0
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {currentPage === 2 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm text-light-secondary">
                    SECTION 9.2 · PROPERTIES
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    2. Linearity &amp; Frequency Shifting
                  </h2>
                </div>
                <p
                  onClick={() => toggleBlockHighlight('p2-intro')}
                  className={`font-body text-body-md text-light-on-surface leading-relaxed text-pretty ${hlClass('p2-intro')}`}
                >
                  Because integration is linear, any linear combination of
                  signals transforms term-by-term. Multiplying by an exponential
                  in time shifts the s-domain pole location.
                </p>
                <div
                  onClick={() => toggleBlockHighlight('p2-eq')}
                  className={`bg-light-surface-container-low border border-light-outline-variant rounded p-4 font-mono text-mono-md text-light-on-surface flex flex-col gap-2 ${
                    highlightOn ? 'cursor-pointer' : ''
                  } ${highlightedBlocks['p2-eq'] ? 'bg-pale-sky border-light-secondary' : ''}`}
                >
                  <div>
                    L&#123;a f(t) + b g(t)&#125; = a F(s) + b G(s)
                  </div>
                  <div>
                    L&#123;e<sup>at</sup> f(t)&#125; = F(s - a)
                  </div>
                </div>
              </div>
            )}

            {currentPage === 3 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm text-light-secondary">
                    SECTION 9.3 · DIFFERENTIAL EQUATIONS
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    3. Derivatives &amp; Initial Conditions
                  </h2>
                </div>
                <p
                  onClick={() => toggleBlockHighlight('p3-intro')}
                  className={`font-body text-body-md text-light-on-surface leading-relaxed text-pretty ${hlClass('p3-intro')}`}
                >
                  Differentiation in the time domain maps to multiplication by{' '}
                  <span className="font-mono">s</span> minus initial values at{' '}
                  <span className="font-mono">t = 0</span>.
                </p>
                <div
                  onClick={() => toggleBlockHighlight('p3-eq')}
                  className={`bg-light-surface-container-low border border-light-outline-variant rounded p-4 font-mono text-mono-md text-light-on-surface flex flex-col gap-2 ${
                    highlightOn ? 'cursor-pointer' : ''
                  } ${highlightedBlocks['p3-eq'] ? 'bg-pale-sky border-light-secondary' : ''}`}
                >
                  <div>L&#123;f&apos;(t)&#125; = s F(s) - f(0)</div>
                  <div>
                    L&#123;f&apos;&apos;(t)&#125; = s<sup>2</sup> F(s) - s f(0)
                    - f&apos;(0)
                  </div>
                </div>
              </div>
            )}

            {currentPage === 4 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm text-light-secondary">
                    SECTION 9.4 · CONVOLUTION
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    4. The Convolution Theorem
                  </h2>
                </div>
                <p
                  onClick={() => toggleBlockHighlight('p4-intro')}
                  className={`font-body text-body-md text-light-on-surface leading-relaxed text-pretty ${hlClass('p4-intro')}`}
                >
                  Multiplication in the s-domain corresponds to convolution in
                  the time domain, which is essential for finding zero-state
                  system responses.
                </p>
                <div
                  onClick={() => toggleBlockHighlight('p4-eq')}
                  className={`bg-light-surface-container-low border border-light-outline-variant rounded p-4 font-mono text-mono-md text-light-on-surface ${
                    highlightOn ? 'cursor-pointer' : ''
                  } ${highlightedBlocks['p4-eq'] ? 'bg-pale-sky border-light-secondary' : ''}`}
                >
                  (f * g)(t) = ∫<sub>0</sub>
                  <sup>t</sup> f(τ) g(t - τ) dτ &nbsp;⇔&nbsp; F(s) G(s)
                </div>
              </div>
            )}

            {currentPage === 5 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm text-light-secondary">
                    SECTION 9.5 · APPLICATION
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    5. Worked RLC Circuit Example
                  </h2>
                </div>
                <p
                  onClick={() => toggleBlockHighlight('p5-intro')}
                  className={`font-body text-body-md text-light-on-surface leading-relaxed text-pretty ${hlClass('p5-intro')}`}
                >
                  For a series RLC circuit driven by a unit step voltage with
                  zero initial energy, KVL in s-space gives:
                </p>
                <div
                  onClick={() => toggleBlockHighlight('p5-eq')}
                  className={`bg-light-surface-container-low border border-light-outline-variant rounded p-4 font-mono text-mono-md text-light-on-surface ${
                    highlightOn ? 'cursor-pointer' : ''
                  } ${highlightedBlocks['p5-eq'] ? 'bg-pale-sky border-light-secondary' : ''}`}
                >
                  I(s) = (1 / s) / (R + sL + 1/(sC)) = 1 / (L s<sup>2</sup> + R
                  s + 1/C)
                </div>
              </div>
            )}

            {currentPage === 6 && (
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-label-sm text-light-secondary">
                    SECTION 9.6 · REVIEW
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    6. Practice Problem Set
                  </h2>
                </div>
                <ol
                  onClick={() => toggleBlockHighlight('p6-list')}
                  className={`list-decimal pl-5 font-body text-body-md text-light-on-surface leading-relaxed flex flex-col gap-2 ${hlClass('p6-list')}`}
                >
                  <li>
                    Solve y&apos;&apos; + 4y&apos; + 3y = e<sup>-t</sup> with
                    y(0) = 0, y&apos;(0) = 1.
                  </li>
                  <li>
                    Compute the convolution (t * sin(2t)) using the s-domain
                    product.
                  </li>
                </ol>
              </div>
            )}

            {/* Running Footer */}
            <div className="flex items-center justify-between border-t border-light-outline-variant pt-3 mt-2">
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                Uploaded by Priya N. · Fall &apos;26
              </span>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                Scholar Notes Demo PDF
              </span>
            </div>
          </article>
        </section>
      </div>
    </AppShell>
  );
}
