'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CalendarPlus, Search, X } from 'lucide-react';
import { AppShell } from './AppShell';
import { useScholar } from './ScholarProvider';
import { formatDecemberDayTitle } from '@/lib/scholar-data';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LEADING_NOV_DAYS = [29, 30];
const DEC_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const TRAILING_JAN_DAYS = [1, 2];

export function CalendarView() {
  const {
    subjects,
    calendarEvents,
    checklist,
    addCalendarActivity,
    toggleChecklistItem,
    openSearch,
  } = useScholar();

  const [selectedDay, setSelectedDay] = useState<number>(6);
  const [modalOpen, setModalOpen] = useState(false);

  // Add Activity form state
  const [activityType, setActivityType] = useState<
    'deadline' | 'activity' | 'exam'
  >('deadline');
  const [activityTitle, setActivityTitle] = useState('');
  const [activityDate, setActivityDate] = useState('2026-12-11');

  const eventsByDay = useMemo(() => {
    const map = new Map<number, typeof calendarEvents>();
    for (const ev of calendarEvents) {
      const list = map.get(ev.day) || [];
      list.push(ev);
      map.set(ev.day, list);
    }
    return map;
  }, [calendarEvents]);

  const selectedEvents = eventsByDay.get(selectedDay) || [];
  const selectedDayTitle = formatDecemberDayTitle(selectedDay);
  const selectedDaySummary =
    selectedEvents.length > 0
      ? selectedEvents.map((e) => e.detail).join(' · ')
      : 'No scheduled exams or deadlines. Open for self-study.';

  const deadlineCount = calendarEvents.filter(
    (e) => e.type === 'deadline'
  ).length + 1; // +1 for MA1102 Problem Set 7 baseline (3 initial)
  const examCount = calendarEvents.filter((e) => e.type === 'exam').length;
  const activityCount =
    calendarEvents.filter((e) => e.type === 'activity').length + 2; // 4 initial

  const handleSaveActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityTitle.trim()) return;
    const parts = activityDate.split('-');
    const parsedDay = Number(parts[2]) || 11;
    addCalendarActivity({
      type: activityType,
      title: activityTitle.trim(),
      day: parsedDay,
    });
    setSelectedDay(Math.max(1, Math.min(31, parsedDay)));
    setActivityTitle('');
    setModalOpen(false);
  };

  return (
    <AppShell activeNav="calendar">
      {/* Page Header & Unified Search */}
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div className="flex flex-col gap-1 shrink-0">
          <p className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
            Maya Lin · Personal Schedule &amp; Deadlines
          </p>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Calendar &amp; Summary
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
            href="/notice-board"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">View notices</span>
          </Link>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-secondary text-light-on-secondary hover:opacity-90 transition-opacity duration-100 whitespace-nowrap shrink-0"
          >
            <CalendarPlus className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="font-label text-label-lg">Add activity</span>
          </button>
        </div>
      </header>

      {/* Per-User Summary Strip */}
      <section
        aria-label="User calendar summary"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
      >
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col justify-between gap-2 h-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Classes this week
            </span>
            <span className="font-mono text-headline-md text-light-secondary tabular-nums">
              18
            </span>
          </div>
          <p className="font-mono text-label-sm text-light-on-surface-variant">
            {subjects.length} active subjects
          </p>
        </article>
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col justify-between gap-2 h-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Deadlines ahead
            </span>
            <span className="font-mono text-headline-md text-light-secondary tabular-nums">
              {deadlineCount}
            </span>
          </div>
          <p className="font-mono text-label-sm text-light-on-surface-variant">
            Next: EE LAB (Dec 9)
          </p>
        </article>
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col justify-between gap-2 h-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Final exams
            </span>
            <span className="font-mono text-headline-md text-light-error tabular-nums">
              {examCount}
            </span>
          </div>
          <p className="font-mono text-label-sm text-light-on-surface-variant">
            MA1102 &amp; CS1101
          </p>
        </article>
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col justify-between gap-2 h-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Activities &amp; labs
            </span>
            <span className="font-mono text-headline-md text-light-tertiary tabular-nums">
              {activityCount}
            </span>
          </div>
          <p className="font-mono text-label-sm text-light-on-surface-variant">
            CS LAB, EE LAB &amp; review
          </p>
        </article>
      </section>

      {/* Main Calendar Grid + Day Summary Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Monthly Calendar (December 2026) */}
        <section
          aria-label="Monthly calendar"
          className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                December 2026
              </h2>
              <span className="font-mono text-label-sm px-2 py-0.5 rounded-sm bg-pale-sky text-light-on-secondary-container">
                Finals Month
              </span>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant">
                <span className="w-2 h-2 rounded-full bg-pale-sky border border-light-outline-variant" />{' '}
                Deadline
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant">
                <span className="w-2 h-2 rounded-full bg-light-error" /> Exam
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-light-on-surface-variant">
                <span className="w-2 h-2 rounded-full bg-icy-blue" /> Activity
              </span>
            </div>
          </div>

          {/* 7-Day Grid */}
          <div className="border-t border-l border-light-outline-variant rounded-sm overflow-x-auto">
            <div className="min-w-[540px]">
              <div className="grid grid-cols-7 bg-light-surface-container-low border-b border-light-outline-variant">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="p-2 text-center font-mono text-label-sm text-light-on-surface-variant border-r border-light-outline-variant"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {LEADING_NOV_DAYS.map((d) => (
                  <div
                    key={`nov-${d}`}
                    className="min-h-20 p-2 border-r border-b border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant font-mono text-label-sm tabular-nums"
                  >
                    {d}
                  </div>
                ))}

                {DEC_DAYS.map((day) => {
                  const isToday = day === 6;
                  const isSelected = day === selectedDay;
                  const dayEvents = eventsByDay.get(day) || [];

                  return (
                    <button
                      key={`dec-${day}`}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`min-h-20 p-2 border-r border-b border-light-outline-variant text-left flex flex-col gap-1 transition-colors duration-100 ${
                        isToday
                          ? 'bg-pale-sky'
                          : isSelected
                            ? 'bg-light-surface-container'
                            : 'hover:bg-light-surface-container-low'
                      }`}
                    >
                      <span
                        className={`font-mono text-label-sm tabular-nums ${
                          isToday
                            ? 'text-light-secondary font-bold'
                            : isSelected
                              ? 'text-light-secondary font-semibold'
                              : 'text-light-on-surface'
                        }`}
                      >
                        {isToday ? '6 · Today' : day}
                      </span>
                      {dayEvents.slice(0, 2).map((ev) => {
                        const chipClass =
                          ev.type === 'session'
                            ? 'bg-light-secondary text-light-on-secondary'
                            : ev.type === 'exam'
                              ? 'bg-light-error-container text-light-on-error-container'
                              : ev.type === 'activity'
                                ? 'bg-icy-blue text-light-on-tertiary-container'
                                : 'bg-pale-sky text-light-on-secondary-container';
                        return (
                          <span
                            key={ev.id}
                            className={`font-mono text-label-sm px-1.5 py-0.5 rounded-sm truncate w-full ${chipClass}`}
                          >
                            {ev.chipLabel}
                          </span>
                        );
                      })}
                      {dayEvents.length > 2 && (
                        <span className="font-mono text-[10px] text-light-on-surface-variant">
                          +{dayEvents.length - 2} more
                        </span>
                      )}
                    </button>
                  );
                })}

                {TRAILING_JAN_DAYS.map((d) => (
                  <div
                    key={`jan-${d}`}
                    className="min-h-20 p-2 border-r border-b border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant font-mono text-label-sm tabular-nums"
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Right: Selected Day & Activity Manager */}
        <aside
          aria-label="Selected day summary"
          className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-5"
        >
          <div className="border-b border-light-outline-variant pb-4 flex flex-col gap-1">
            <span className="font-mono text-label-sm text-light-secondary">
              Day Breakdown
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              {selectedDayTitle}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {selectedDaySummary}
            </p>
          </div>

          {selectedEvents.length > 0 && (
            <div className="flex flex-col gap-2">
              <h3 className="font-label text-label-md text-light-on-surface">
                Scheduled items
              </h3>
              {selectedEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 rounded border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-0.5"
                >
                  <span className="font-mono text-label-sm text-light-secondary uppercase">
                    {ev.type}
                  </span>
                  <span className="font-label text-label-md text-light-on-surface">
                    {ev.detail}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-md text-light-on-surface">
              Activities &amp; deadlines checklist
            </h3>
            {checklist.map((item) => (
              <label
                key={item.id}
                className="flex items-start gap-3 p-3 rounded border border-light-outline-variant bg-light-surface cursor-pointer hover:bg-light-surface-container-low transition-colors"
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleChecklistItem(item.id)}
                  className="mt-0.5 rounded-sm border-light-outline text-light-primary focus:ring-0"
                />
                <div className="min-w-0">
                  <div
                    className={`font-label text-label-md ${
                      item.completed
                        ? 'line-through text-light-on-surface-variant'
                        : 'text-light-on-surface'
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    {item.meta}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </aside>
      </div>

      {/* Add Activity Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <form
            onSubmit={handleSaveActivity}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded w-full max-w-md p-6 flex flex-col gap-5 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <h2
                id="activity-modal-title"
                className="font-headline text-title-lg text-light-on-surface"
              >
                Add activity or deadline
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
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Type
                </span>
                <select
                  value={activityType}
                  onChange={(e) =>
                    setActivityType(
                      e.target.value as 'deadline' | 'activity' | 'exam'
                    )
                  }
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
                >
                  <option value="deadline">Assignment Deadline</option>
                  <option value="activity">
                    Campus Activity / Study Group
                  </option>
                  <option value="exam">Exam Reminder</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Title
                </span>
                <input
                  type="text"
                  required
                  value={activityTitle}
                  onChange={(e) => setActivityTitle(e.target.value)}
                  placeholder="e.g., MA1102 Problem Set 6"
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Date (December 2026)
                </span>
                <input
                  type="date"
                  min="2026-12-01"
                  max="2026-12-31"
                  value={activityDate}
                  onChange={(e) => setActivityDate(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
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
                Save to calendar
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
