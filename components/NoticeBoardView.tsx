'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { BellPlus, Check, Search, X } from 'lucide-react';
import { AppShell } from './AppShell';
import { useScholar } from './ScholarProvider';
import {
  NoticeCategory,
  RADAR_ITEMS,
  SubjectCode,
} from '@/lib/scholar-data';

type NoticeFilter = 'all' | NoticeCategory;

export function NoticeBoardView() {
  const {
    subjects,
    notices,
    addNotice,
    pinNoticeToCalendar,
    toggleNoticeRsvp,
    openSearch,
  } = useScholar();

  const [filter, setFilter] = useState<NoticeFilter>('all');
  const [modalOpen, setModalOpen] = useState(false);

  // Modal form state
  const [newCategory, setNewCategory] = useState<NoticeCategory>('exam');
  const [newSubject, setNewSubject] = useState<SubjectCode>('CS1101');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');

  const visibleNotices = useMemo(() => {
    if (filter === 'all') return notices;
    return notices.filter((n) => n.category === filter);
  }, [notices, filter]);

  const tabs: { key: NoticeFilter; label: string }[] = [
    { key: 'all', label: 'All Notices' },
    { key: 'exam', label: 'Exams' },
    { key: 'deadline', label: 'Deadlines' },
    { key: 'dept', label: 'Departmental' },
  ];

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addNotice({
      category: newCategory,
      subject: newSubject,
      title: newTitle.trim(),
      body:
        newBody.trim() ||
        'Shared bulletin posted to the Fall ’26 cohort notice board.',
    });
    setNewTitle('');
    setNewBody('');
    setModalOpen(false);
  };

  return (
    <AppShell activeNav="notice-board">
      {/* Page Header & Unified Search */}
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div className="flex flex-col gap-1 shrink-0">
          <p className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
            Academic Bulletins · Fall &apos;26
          </p>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Notice Board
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
            href="/calendar"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Open calendar</span>
          </Link>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-secondary text-light-on-secondary hover:opacity-90 transition-opacity duration-100 whitespace-nowrap shrink-0"
          >
            <BellPlus className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="font-label text-label-lg">Post notice</span>
          </button>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
        <div
          role="tablist"
          aria-label="Notice categories"
          className="flex items-center gap-5 overflow-x-auto"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`pb-2 border-b-2 whitespace-nowrap shrink-0 transition-colors duration-100 ${
                  active
                    ? 'border-light-secondary text-light-secondary'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="font-label text-label-md">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
          {visibleNotices.length} active{' '}
          {visibleNotices.length === 1 ? 'bulletin' : 'bulletins'}
        </span>
      </div>

      {/* Main 2-Column Notice Feed + Exam Countdown Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Notice Cards */}
        <section
          aria-label="Posted notices"
          className="lg:col-span-8 flex flex-col gap-4"
        >
          {visibleNotices.map((notice) => {
            const catBadgeClass =
              notice.category === 'exam'
                ? 'bg-light-error-container text-light-on-error-container'
                : notice.category === 'dept'
                  ? 'bg-icy-blue text-light-on-tertiary-container'
                  : 'bg-pale-sky text-light-on-secondary-container';
            const subjBadgeClass =
              notice.category === 'exam'
                ? 'bg-pale-sky text-light-on-secondary-container'
                : 'bg-light-surface-container text-light-on-surface-variant';

            return (
              <article
                key={notice.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-4"
              >
                <header className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`font-mono text-label-sm px-2 py-0.5 rounded-sm ${catBadgeClass}`}
                      >
                        {notice.categoryLabel}
                      </span>
                      <span
                        className={`font-mono text-label-sm px-2 py-0.5 rounded-sm ${subjBadgeClass}`}
                      >
                        {notice.subject}
                      </span>
                    </div>
                    <h2 className="font-headline text-title-lg text-light-on-surface mt-1">
                      {notice.title}
                    </h2>
                  </div>
                  <span
                    className={`font-mono text-label-sm shrink-0 tabular-nums whitespace-nowrap ${
                      notice.isUrgent
                        ? 'text-light-error'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {notice.dateLabel}
                  </span>
                </header>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {notice.body}
                </p>

                <footer className="flex items-center justify-between gap-4 pt-3 border-t border-light-outline-variant flex-wrap">
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    {notice.postedBy}
                  </span>
                  <div className="flex items-center gap-2">
                    {notice.actionType === 'exam' && (
                      <>
                        <Link
                          href={`/subject-notes?subject=${encodeURIComponent(notice.subject)}`}
                          className="px-3 py-1.5 rounded border border-light-outline-variant text-label-md font-label text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap"
                        >
                          Study notes
                        </Link>
                        <button
                          type="button"
                          onClick={() => pinNoticeToCalendar(notice.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-secondary text-light-on-secondary text-label-md font-label hover:opacity-90 whitespace-nowrap"
                        >
                          {notice.pinnedToCalendar && (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {notice.pinnedToCalendar
                              ? 'Pinned'
                              : 'Pin to calendar'}
                          </span>
                        </button>
                      </>
                    )}

                    {notice.actionType === 'pin' && (
                      <button
                        type="button"
                        onClick={() => pinNoticeToCalendar(notice.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-label-md font-label whitespace-nowrap transition-colors ${
                          notice.pinnedToCalendar
                            ? 'bg-pale-sky text-light-on-secondary-container border border-light-outline-variant'
                            : 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        {notice.pinnedToCalendar && (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {notice.pinnedToCalendar
                            ? 'Pinned to calendar'
                            : 'Pin to calendar'}
                        </span>
                      </button>
                    )}

                    {notice.actionType === 'rsvp' && (
                      <button
                        type="button"
                        onClick={() => toggleNoticeRsvp(notice.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-label-md font-label whitespace-nowrap transition-colors ${
                          notice.rsvpSaved
                            ? 'bg-icy-blue text-light-on-tertiary-container border border-light-outline-variant'
                            : 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        {notice.rsvpSaved && (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {notice.rsvpSaved ? 'Seat saved' : 'Save seat'}
                        </span>
                      </button>
                    )}

                    {notice.actionType === 'upload' && (
                      <Link
                        href={`/subject-notes?subject=${encodeURIComponent(notice.subject)}`}
                        className="px-3 py-1.5 rounded border border-light-outline-variant text-label-md font-label text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap"
                      >
                        Upload draft
                      </Link>
                    )}
                  </div>
                </footer>
              </article>
            );
          })}
        </section>

        {/* Right: Exam & Deadline Countdown Rail */}
        <aside
          aria-label="Upcoming exam and deadline countdown"
          className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-5"
        >
          <div className="border-b border-light-outline-variant pb-4">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Exam &amp; deadline radar
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Sorted chronologically from today.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            {RADAR_ITEMS.map((item) => {
              const chipClass =
                item.tone === 'error'
                  ? 'bg-light-error-container text-light-on-error-container'
                  : item.tone === 'icy-blue'
                    ? 'bg-icy-blue text-light-on-tertiary-container'
                    : item.tone === 'pale-sky'
                      ? 'bg-pale-sky text-light-on-secondary-container'
                      : 'bg-light-surface-container text-light-on-surface-variant';
              return (
                <div
                  key={item.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-title text-title-md text-light-on-surface truncate">
                      {item.title}
                    </div>
                    <div className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                      {item.meta}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-label-sm px-2 py-0.5 rounded-sm shrink-0 tabular-nums whitespace-nowrap ${chipClass}`}
                  >
                    {item.countdown}
                  </span>
                </div>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Post Notice Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <form
            onSubmit={handlePublish}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded w-full max-w-md p-6 flex flex-col gap-5 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <h2
                id="notice-modal-title"
                className="font-headline text-title-lg text-light-on-surface"
              >
                Post notice or deadline
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
              >
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Category
                  </span>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as NoticeCategory)
                    }
                    className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
                  >
                    <option value="exam">Exam Details</option>
                    <option value="deadline">Assignment Deadline</option>
                    <option value="dept">Departmental</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Subject
                  </span>
                  <select
                    value={newSubject}
                    onChange={(e) =>
                      setNewSubject(e.target.value as SubjectCode)
                    }
                    className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
                  >
                    {subjects.map((sub) => (
                      <option key={sub.code} value={sub.code}>
                        {sub.code}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Title
                </span>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., CS1101 Office Hours Extended"
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Details
                </span>
                <textarea
                  rows={3}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Location, due time, or exam instructions..."
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
                />
              </label>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded border border-light-outline-variant text-label-lg font-label text-light-on-surface hover:bg-light-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-light-secondary text-light-on-secondary text-label-lg font-label hover:opacity-90"
              >
                Publish notice
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
