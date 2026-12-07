'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  FileUp,
  Search,
  X,
} from 'lucide-react';
import { AppShell } from './AppShell';
import { useScholar } from './ScholarProvider';
import { SubjectIcon } from './SubjectIcon';
import { UploadMaterialModal } from './UploadMaterialModal';
import {
  RecentFile,
  WEEKLY_STUDY_HOURS,
  triggerFileDownload,
} from '@/lib/scholar-data';

export function DashboardView() {
  const {
    subjects,
    schedule,
    recentFiles,
    toggleAttendance,
    openSearch,
    showToast,
  } = useScholar();

  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState<RecentFile | null>(null);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const featuredAnalyticsCodes = ['MA1102', 'EE1101', 'EC1102', 'ES1101'];
  const featuredSubjects = featuredAnalyticsCodes
    .map((code) => subjects.find((s) => s.code === code))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const scrollToAnalytics = () => {
    const el = document.getElementById('analytics-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownload = (file: RecentFile) => {
    triggerFileDownload(
      file.fileName,
      `${file.title}\n${file.previewMeta}\n\n${file.previewBody}\n\nExported from Scholar Notes (Fall '26)`
    );
    showToast(`Downloading ${file.fileName}...`);
  };

  return (
    <AppShell activeNav="dashboard" onAttendanceClick={scrollToAnalytics}>
      {/* Page Header & Unified Search */}
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div className="flex flex-col gap-1 shrink-0">
          <p className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
            Sunday, Dec 6 · Week 14
          </p>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Hi, Maya
          </h1>
        </div>

        {/* Unified Search Bar (Ctrl + K) */}
        <button
          type="button"
          onClick={openSearch}
          aria-label="Search everything (Ctrl + K)"
          className="flex-1 max-w-md w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary text-left transition-colors duration-100 group"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Search
              className="w-[18px] h-[18px] text-light-secondary shrink-0"
              aria-hidden="true"
            />
            <span className="font-body text-body-md text-light-on-surface-variant truncate">
              Search notes, subjects, notices, calendar...
            </span>
          </div>
          <kbd className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm text-light-on-surface-variant group-hover:text-light-secondary whitespace-nowrap">
            Ctrl + K
          </kbd>
        </button>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/subject-notes"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Browse library</span>
          </Link>
          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-secondary text-light-on-secondary hover:opacity-90 transition-opacity duration-100 whitespace-nowrap shrink-0"
          >
            <FileUp className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="font-label text-label-lg">Upload notes</span>
          </button>
        </div>
      </header>

      {/* Top: Today's Schedule (Left) + Recently Opened Files (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Today's Schedule */}
        <section
          aria-label="Today's class schedule"
          className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-5 h-full"
        >
          <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Today&apos;s schedule
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Log attendance directly as you arrive in class.
              </p>
            </div>
            <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
              {schedule.length} sessions
            </span>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            {schedule.map((session) => (
              <div
                key={session.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0 pt-0.5">
                    {session.time}
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`font-mono text-label-sm px-2 py-0.5 rounded-sm ${
                          session.attended
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-surface-container text-light-on-surface-variant'
                        }`}
                      >
                        {session.subjectCode}
                      </span>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {session.title}
                      </h3>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {session.location} · {session.instructor} ·{' '}
                      {session.timeRange}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleAttendance(session.id)}
                  className={
                    session.attended
                      ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-secondary-container text-light-secondary border border-light-outline-variant text-label-md font-mono shrink-0 whitespace-nowrap transition-colors duration-100'
                      : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low text-label-md font-label shrink-0 whitespace-nowrap transition-colors duration-100'
                  }
                >
                  {session.attended ? (
                    <>
                      <CheckCircle2
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Attended</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Mark attended</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Recently Opened Files (Compact List) */}
        <section
          aria-label="Recently opened files"
          className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-5 h-full"
        >
          <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div className="min-w-0">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Recently opened files
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Quick access to your latest study documents.
              </p>
            </div>
            <Link
              href="/subject-notes"
              className="font-label text-label-md text-light-secondary hover:underline whitespace-nowrap shrink-0 pt-0.5"
            >
              View all
            </Link>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant flex-1">
            {recentFiles.map((file) => (
              <div
                key={file.id}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface truncate">
                    {file.title}
                  </h3>
                  <p className="font-mono text-label-sm text-light-on-surface-variant tabular-nums truncate">
                    {file.subject} · {file.categoryLabel} · {file.opened}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPreviewFile(file)}
                    className="px-2.5 py-1 rounded border border-light-outline-variant text-label-md font-label text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(file)}
                    aria-label={`Download ${file.title}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Compact Class-Wise Attendance Cards */}
      <section aria-label="Class-wise attendance" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-md text-light-on-surface">
            Class-wise attendance
          </h2>
          <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
            {subjects.length} courses · 80% min
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
          {subjects.map((sub) => {
            const pct = Math.round((sub.attended / sub.total) * 100);
            const below = pct < 80;
            const chipClass = below
              ? 'bg-light-error-container text-light-on-error-container'
              : sub.tone === 'icy-blue'
                ? 'bg-icy-blue text-light-on-tertiary-container'
                : 'bg-pale-sky text-light-on-secondary-container';
            const barClass = below
              ? 'bg-light-error'
              : sub.barColor === 'accent'
                ? 'bg-accent'
                : sub.barColor === 'wisteria'
                  ? 'bg-wisteria-blue'
                  : 'bg-light-secondary';

            return (
              <Link
                key={sub.code}
                href={`/subject-notes?subject=${encodeURIComponent(sub.code)}`}
                className="bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-secondary rounded p-3 flex flex-col justify-between gap-2 h-full transition-colors duration-100"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-label-sm px-1.5 py-0.5 rounded-sm ${chipClass}`}
                  >
                    <SubjectIcon name={sub.icon} className="w-3.5 h-3.5" />
                    {sub.code}
                  </span>
                  <span
                    className={`font-mono text-title-md tabular-nums ${
                      below ? 'text-light-error' : 'text-light-secondary'
                    }`}
                  >
                    {pct}%
                  </span>
                </div>
                <h3 className="font-title text-label-md text-light-on-surface truncate">
                  {sub.name}
                </h3>
                <div className="w-full h-1 rounded-sm bg-light-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-sm transition-all duration-200 ${barClass}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bottom: Full-Width Attendance & Analytics (Side-by-Side) */}
      <section
        id="analytics-section"
        aria-label="Attendance and study analytics"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-light-outline-variant pb-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Attendance &amp; analytics
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Minimum 80% required per subject.
            </p>
          </div>
          <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
            Term 3 · Week 14 summary
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Subject Attendance Breakdown */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {featuredSubjects.map((sub) => {
              const pct = Math.round((sub.attended / sub.total) * 100);
              const below = pct < 80;
              const barClass = below
                ? 'bg-light-error'
                : sub.code === 'MA1102'
                  ? 'bg-light-secondary'
                  : sub.code === 'EE1101'
                    ? 'bg-accent'
                    : 'bg-icy-blue';
              const textClass = below
                ? 'text-light-error'
                : sub.code === 'EC1102'
                  ? 'text-light-on-surface-variant'
                  : 'text-light-secondary';

              return (
                <div key={sub.code} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-body-sm gap-2">
                    <span className="font-label text-label-md text-light-on-surface truncate">
                      {sub.code} · {sub.shortName}
                    </span>
                    <span
                      className={`font-mono text-label-sm tabular-nums shrink-0 ${textClass}`}
                    >
                      {pct}% ({sub.attended}/{sub.total})
                      {below ? ' · Below 80%' : ''}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-sm bg-light-surface-container overflow-hidden">
                    <div
                      className={`h-full rounded-sm transition-all duration-200 ${barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Weekly Study Hours Bar Chart */}
          <div className="lg:col-span-6 pt-4 border-t lg:pt-0 lg:border-t-0 lg:border-l border-light-outline-variant lg:pl-8 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface">
                Notes &amp; PDFs opened (hours)
              </span>
              <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                {hoveredDay !== null
                  ? `${WEEKLY_STUDY_HOURS[hoveredDay].label}: ${WEEKLY_STUDY_HOURS[hoveredDay].hours}h`
                  : '14.5h this week'}
              </span>
            </div>
            <div className="grid grid-cols-7 gap-3 items-end h-36 pt-2">
              {WEEKLY_STUDY_HOURS.map((bar, idx) => {
                const bg =
                  bar.tone === 'secondary'
                    ? 'bg-light-secondary'
                    : bar.tone === 'icy'
                      ? 'bg-icy-blue'
                      : bar.tone === 'accent'
                        ? 'bg-accent'
                        : 'bg-light-secondary-container';
                const labelColor =
                  bar.tone === 'secondary'
                    ? 'text-light-secondary'
                    : 'text-light-on-surface-variant';
                return (
                  <div
                    key={bar.label}
                    onMouseEnter={() => setHoveredDay(idx)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className="flex flex-col items-center gap-1.5 h-full justify-end cursor-default"
                    title={`${bar.label}: ${bar.hours} hours`}
                  >
                    <div
                      className={`w-full rounded-t-sm transition-opacity duration-100 ${bg} ${
                        hoveredDay !== null && hoveredDay !== idx
                          ? 'opacity-50'
                          : 'opacity-100'
                      }`}
                      style={{ height: `${bar.percent}%` }}
                    />
                    <span className={`font-mono text-label-sm ${labelColor}`}>
                      {bar.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Upload Modal */}
      <UploadMaterialModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        heading="Upload class material"
      />

      {/* Quick Preview Modal */}
      {previewFile && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewFile(null);
          }}
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded w-full max-w-xl p-6 flex flex-col gap-4 shadow-lg">
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-3">
              <div>
                <h2
                  id="preview-modal-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  {previewFile.title}
                </h2>
                <p className="font-mono text-label-sm text-light-on-surface-variant mt-0.5">
                  {previewFile.previewMeta}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewFile(null)}
                aria-label="Close preview"
                className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface shrink-0"
              >
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-5 font-body text-body-md text-light-on-surface leading-relaxed">
              <p className="mb-2 font-semibold">Summary Excerpt</p>
              <p className="text-light-on-surface-variant">
                {previewFile.previewBody}
              </p>
            </div>
            <div className="flex items-center justify-between gap-3 flex-wrap">
              {previewFile.hasFullPdf ? (
                <Link
                  href="/pdf-viewer"
                  onClick={() => setPreviewFile(null)}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-light-secondary hover:underline"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Open full PDF viewer</span>
                </Link>
              ) : (
                <Link
                  href={`/subject-notes?subject=${encodeURIComponent(previewFile.subject)}`}
                  onClick={() => setPreviewFile(null)}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-light-secondary hover:underline"
                >
                  <span>Open in {previewFile.subject} library</span>
                </Link>
              )}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewFile(null)}
                  className="px-4 py-2 rounded border border-light-outline-variant text-label-lg font-label text-light-on-surface hover:bg-light-surface-container-low"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleDownload(previewFile);
                    setPreviewFile(null);
                  }}
                  className="px-4 py-2 rounded bg-light-secondary text-light-on-secondary text-label-lg font-label hover:opacity-90"
                >
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
