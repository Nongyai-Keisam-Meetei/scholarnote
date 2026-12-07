'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import {
  BookOpen,
  Calendar,
  ChevronRight,
  ClipboardCheck,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Megaphone,
  RotateCcw,
} from 'lucide-react';
import avatarMaya from '@/src/assets/images/avatar_maya_1796624718451.jpg';
import { useScholar } from './ScholarProvider';
import { SubjectIcon } from './SubjectIcon';
import { UnifiedSearchModal } from './UnifiedSearchModal';

export type ActiveNav =
  | 'dashboard'
  | 'subject-notes'
  | 'notice-board'
  | 'calendar'
  | 'profile';

interface AppShellProps {
  activeNav: ActiveNav;
  children: React.ReactNode;
  showSidebarWidgets?: boolean;
  onAttendanceClick?: () => void;
}

export function AppShell({
  activeNav,
  children,
  showSidebarWidgets = true,
  onAttendanceClick,
}: AppShellProps) {
  const router = useRouter();
  const {
    subjects,
    getSubjectFileCount,
    focusSeconds,
    focusRunning,
    focusStatus,
    toggleFocusTimer,
    resetFocusTimer,
    setSignedIn,
  } = useScholar();

  const pinnedSubjects = subjects.filter((s) => s.pinned);
  const minutes = String(Math.floor(focusSeconds / 60)).padStart(2, '0');
  const seconds = String(focusSeconds % 60).padStart(2, '0');

  const handleSignOut = () => {
    setSignedIn(false);
    router.push('/sign-in');
  };

  const navItems: {
    key: Exclude<ActiveNav, 'profile'>;
    label: string;
    href: string;
    icon: React.ReactNode;
  }[] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      href: '/',
      icon: <LayoutDashboard className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
    },
    {
      key: 'subject-notes',
      label: 'Subject Notes',
      href: '/subject-notes',
      icon: <FolderOpen className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
    },
    {
      key: 'notice-board',
      label: 'Notice Board',
      href: '/notice-board',
      icon: <Megaphone className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
    },
    {
      key: 'calendar',
      label: 'Calendar',
      href: '/calendar',
      icon: <Calendar className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      {/* Persistent Side Navigation */}
      <aside className="w-full lg:w-60 shrink-0 lg:min-h-screen bg-light-surface-container-low border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col justify-between p-5 gap-6">
        <div className="flex flex-col gap-6">
          {/* Brand Mark */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="font-headline text-title-md text-light-on-surface leading-tight">
                Scholar Notes
              </div>
              <div className="font-mono text-label-sm text-light-on-surface-variant">
                Fall &apos;26 · Term 3
              </div>
            </div>
          </Link>

          {/* Primary Navigation */}
          <nav
            aria-label="Primary"
            className="flex flex-row lg:flex-col gap-1 overflow-x-auto"
          >
            {navItems.map((item) => {
              const isActive = activeNav === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded transition-colors duration-100 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                  }`}
                >
                  {item.icon}
                  <span className="font-label text-label-lg whitespace-nowrap">
                    {item.label}
                  </span>
                </Link>
              );
            })}

            {onAttendanceClick ? (
              <button
                type="button"
                onClick={onAttendanceClick}
                className="flex items-center gap-3 px-3 py-2.5 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-100 whitespace-nowrap shrink-0 text-left"
              >
                <ClipboardCheck
                  className="w-[18px] h-[18px] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-label-lg whitespace-nowrap">
                  Attendance
                </span>
              </button>
            ) : (
              <Link
                href="/#analytics-section"
                className="flex items-center gap-3 px-3 py-2.5 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-100 whitespace-nowrap shrink-0"
              >
                <ClipboardCheck
                  className="w-[18px] h-[18px] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-label-lg whitespace-nowrap">
                  Attendance
                </span>
              </Link>
            )}
          </nav>

          {showSidebarWidgets && (
            <>
              {/* Pinned Subjects */}
              <div className="hidden lg:flex flex-col gap-2 pt-4 border-t border-light-outline-variant">
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                    Pinned subjects
                  </span>
                  <Link
                    href="/subject-notes"
                    className="font-label text-label-sm text-light-secondary hover:underline"
                  >
                    All
                  </Link>
                </div>
                <div className="flex flex-col gap-1">
                  {pinnedSubjects.map((sub) => (
                    <Link
                      key={sub.code}
                      href={`/subject-notes?subject=${encodeURIComponent(sub.code)}`}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded hover:bg-light-surface-container transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <SubjectIcon
                          name={sub.icon}
                          className="w-4 h-4 text-light-secondary shrink-0"
                        />
                        <span className="font-label text-label-md text-light-on-surface truncate">
                          {sub.sidebarLabel}
                        </span>
                      </div>
                      <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                        {getSubjectFileCount(sub.code)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Upcoming Deadlines Widget */}
              <div className="hidden lg:flex flex-col gap-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                    Due soon
                  </span>
                  <Link
                    href="/calendar"
                    className="font-label text-label-sm text-light-secondary hover:underline"
                  >
                    Calendar
                  </Link>
                </div>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/calendar"
                    className="flex flex-col gap-0.5 hover:opacity-80 transition-opacity"
                  >
                    <span className="font-label text-label-md text-light-on-surface truncate">
                      MA1102 Problem Set 7
                    </span>
                    <span className="font-mono text-label-sm text-light-secondary">
                      Tomorrow · 23:59
                    </span>
                  </Link>
                  <div className="border-t border-light-outline-variant pt-2">
                    <Link
                      href="/calendar"
                      className="flex flex-col gap-0.5 hover:opacity-80 transition-opacity"
                    >
                      <span className="font-label text-label-md text-light-on-surface truncate">
                        EE Lab Report #4
                      </span>
                      <span className="font-mono text-label-sm text-light-on-surface-variant">
                        Dec 9 · 17:00
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Focus Study Timer Widget */}
              <div className="hidden lg:flex flex-col gap-2.5 bg-light-secondary-container/50 border border-accent/40 rounded p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-sm text-light-on-secondary-container uppercase tracking-wider">
                    Study timer
                  </span>
                  <span className="font-mono text-label-sm text-light-secondary">
                    {focusStatus}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
                    {minutes}:{seconds}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={toggleFocusTimer}
                      className="px-2.5 py-1 rounded bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      {focusRunning ? 'Pause' : 'Start'}
                    </button>
                    <button
                      type="button"
                      onClick={resetFocusTimer}
                      aria-label="Reset timer"
                      title="Reset timer"
                      className="w-7 h-7 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface flex items-center justify-center transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Block at Side Nav */}
        <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
          {activeNav === 'profile' ? (
            <Link
              href="/profile"
              aria-current="page"
              className="flex items-center justify-between gap-2 p-2 rounded bg-light-secondary-container text-light-on-secondary-container"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Image
                  src={avatarMaya}
                  alt="Maya Lin"
                  width={36}
                  height={36}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-light-outline-variant shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-title text-title-md truncate">
                    Maya Lin
                  </div>
                  <div className="font-mono text-label-sm text-light-on-surface-variant truncate">
                    Profile &amp; Auth
                  </div>
                </div>
              </div>
              <ChevronRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            </Link>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <Link
                href="/profile"
                className="flex items-center gap-3 min-w-0 hover:opacity-80 transition-opacity"
              >
                <Image
                  src={avatarMaya}
                  alt="Maya Lin"
                  width={36}
                  height={36}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-light-outline-variant shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-title text-title-md text-light-on-surface truncate">
                    Maya Lin
                  </div>
                  <div className="font-mono text-label-sm text-light-on-surface-variant truncate">
                    CS &amp; Bio · &apos;28
                  </div>
                </div>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                title="Sign out"
                className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container transition-colors duration-100 shrink-0"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area with subtle route transition */}
      <motion.main
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
        className="flex-1 min-w-0 p-6 lg:p-8 pb-24 flex flex-col gap-6"
      >
        {children}
      </motion.main>

      <UnifiedSearchModal />
    </div>
  );
}
