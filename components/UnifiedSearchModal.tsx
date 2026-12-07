'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Calendar,
  FileText,
  Megaphone,
  Search,
} from 'lucide-react';
import { useScholar } from './ScholarProvider';
import { SubjectIcon } from './SubjectIcon';

type Scope = 'all' | 'notes' | 'subjects' | 'notices' | 'calendar';

interface SearchEntry {
  id: string;
  scope: Exclude<Scope, 'all'>;
  title: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  href: string;
  icon: React.ReactNode;
}

export function UnifiedSearchModal() {
  const {
    searchOpen,
    closeSearch,
    resources,
    subjects,
    notices,
    calendarEvents,
    getSubjectFileCount,
  } = useScholar();

  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<Scope>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [searchOpen]);

  const handleClose = () => {
    setQuery('');
    setScope('all');
    closeSearch();
  };

  const entries = useMemo<SearchEntry[]>(() => {
    const noteEntries: SearchEntry[] = resources.map((r) => ({
      id: `s-${r.id}`,
      scope: 'notes',
      title: r.title,
      subtitle: r.hasFullPdf
        ? `${r.subject} · Class Notes · Demo PDF Viewer`
        : r.meta,
      badge: r.category === 'books' ? 'Book' : r.category === 'misc' ? r.badgeLabel : 'PDF',
      badgeClass:
        r.category === 'books'
          ? 'bg-icy-blue text-light-on-tertiary-container'
          : r.category === 'misc'
            ? 'bg-light-surface-container text-light-on-surface-variant'
            : 'bg-pale-sky text-light-on-secondary-container',
      href: r.hasFullPdf ? '/pdf-viewer' : `/subject-notes?subject=${encodeURIComponent(r.subject)}`,
      icon:
        r.category === 'books' ? (
          <BookOpen className="w-[18px] h-[18px] text-light-secondary shrink-0" aria-hidden="true" />
        ) : (
          <FileText className="w-[18px] h-[18px] text-light-secondary shrink-0" aria-hidden="true" />
        ),
    }));

    const subjectEntries: SearchEntry[] = subjects.map((s) => {
      const pct = Math.round((s.attended / s.total) * 100);
      return {
        id: `s-sub-${s.code}`,
        scope: 'subjects',
        title: `${s.name} (${s.code})`,
        subtitle: `Subject · ${getSubjectFileCount(s.code)} files · ${pct}% attendance`,
        badge: 'Subject',
        badgeClass: 'bg-light-surface-container text-light-on-surface-variant',
        href: `/subject-notes?subject=${encodeURIComponent(s.code)}`,
        icon: (
          <SubjectIcon
            name={s.icon}
            className="w-[18px] h-[18px] text-light-secondary shrink-0"
          />
        ),
      };
    });

    const noticeEntries: SearchEntry[] = notices.map((n) => ({
      id: `s-${n.id}`,
      scope: 'notices',
      title: n.title,
      subtitle: `Notice Board · ${n.dateLabel}`,
      badge: n.category === 'exam' ? 'Exam' : n.category === 'deadline' ? 'Due' : 'Notice',
      badgeClass:
        n.category === 'exam'
          ? 'bg-light-error-container text-light-on-error-container'
          : 'bg-pale-sky text-light-on-secondary-container',
      href: '/notice-board',
      icon: (
        <Megaphone
          className={`w-[18px] h-[18px] shrink-0 ${
            n.category === 'exam' ? 'text-light-error' : 'text-light-secondary'
          }`}
          aria-hidden="true"
        />
      ),
    }));

    const calEntries: SearchEntry[] = calendarEvents
      .filter((ev) => ev.type !== 'session')
      .map((ev) => ({
        id: `s-${ev.id}`,
        scope: 'calendar',
        title: ev.detail,
        subtitle: `Calendar · ${ev.title}`,
        badge: ev.type === 'exam' ? 'Exam' : ev.type === 'deadline' ? 'Due' : 'Event',
        badgeClass:
          ev.type === 'exam'
            ? 'bg-light-error-container text-light-on-error-container'
            : ev.type === 'activity'
              ? 'bg-icy-blue text-light-on-tertiary-container'
              : 'bg-pale-sky text-light-on-secondary-container',
        href: '/calendar',
        icon: (
          <Calendar className="w-[18px] h-[18px] text-light-secondary shrink-0" aria-hidden="true" />
        ),
      }));

    return [...noteEntries, ...subjectEntries, ...noticeEntries, ...calEntries];
  }, [resources, subjects, notices, calendarEvents, getSubjectFileCount]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      const scopeMatch = scope === 'all' || item.scope === scope;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return scopeMatch && textMatch;
    });
  }, [entries, query, scope]);

  if (!searchOpen) return null;

  const scopeTabs: { key: Scope; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'notes', label: 'Notes & PDFs' },
    { key: 'subjects', label: 'Subjects' },
    { key: 'notices', label: 'Notices' },
    { key: 'calendar', label: 'Calendar' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/50 flex items-start justify-center p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unified-search-label"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded w-full max-w-2xl overflow-hidden flex flex-col shadow-lg">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-light-outline-variant">
          <Search
            className="w-5 h-5 text-light-secondary shrink-0"
            aria-hidden="true"
          />
          <label id="unified-search-label" htmlFor="unified-search-input" className="sr-only">
            Search everything in Scholar Notes
          </label>
          <input
            ref={inputRef}
            id="unified-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, PDFs, subjects, notices, deadlines..."
            className="flex-1 bg-transparent border-0 p-0 text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
          />
          <button
            type="button"
            onClick={handleClose}
            className="px-2 py-0.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap shrink-0"
          >
            Esc
          </button>
        </div>

        {/* Scope Filters */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-light-surface-container-low border-b border-light-outline-variant overflow-x-auto">
          {scopeTabs.map((tab) => {
            const active = scope === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setScope(tab.key)}
                className={`px-2.5 py-1 rounded-sm font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-100 ${
                  active
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="divide-y divide-light-outline-variant max-h-96 overflow-y-auto">
            {filtered.slice(0, 14).map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={closeSearch}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-light-surface-container-low transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.icon}
                  <div className="min-w-0">
                    <div className="font-title text-title-md text-light-on-surface truncate">
                      {item.title}
                    </div>
                    <div className="font-mono text-label-sm text-light-on-surface-variant truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <span
                  className={`font-mono text-label-sm px-2 py-0.5 rounded-sm shrink-0 ${item.badgeClass}`}
                >
                  {item.badge}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="px-4 py-8 text-center font-body text-body-md text-light-on-surface-variant">
            No matching notes, subjects, notices, or calendar items found.
          </div>
        )}
      </div>
    </div>
  );
}
