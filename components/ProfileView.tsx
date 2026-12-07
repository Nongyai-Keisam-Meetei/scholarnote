'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import avatarMaya from '@/src/assets/images/avatar_maya_1796624718451.jpg';
import { AppShell } from './AppShell';
import { useScholar } from './ScholarProvider';

export function ProfileView() {
  const router = useRouter();
  const { subjects, userEmail, preferences, updatePreferences, setSignedIn } =
    useScholar();

  const handleSignOut = () => {
    setSignedIn(false);
    router.push('/sign-in');
  };

  return (
    <AppShell activeNav="profile" showSidebarWidgets={false}>
      {/* Page Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
            Student Account · Fall &apos;26
          </p>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Profile &amp; Preferences
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-error hover:bg-light-error-container transition-colors duration-100 whitespace-nowrap"
          >
            <LogOut className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="font-label text-label-lg">Sign out</span>
          </button>
        </div>
      </header>

      {/* Profile Content */}
      <div className="max-w-4xl flex flex-col gap-6">
        <section
          aria-label="Student profile"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col gap-6"
        >
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
            <div className="flex items-center gap-4">
              <Image
                src={avatarMaya}
                alt="Maya Lin"
                width={64}
                height={64}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover border border-light-outline-variant shrink-0"
              />
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Maya Lin
                  </h2>
                  <span className="font-mono text-label-sm px-2.5 py-0.5 rounded-sm bg-pale-sky text-light-on-secondary-container">
                    Active Session
                  </span>
                </div>
                <p className="font-mono text-body-sm text-light-on-surface-variant">
                  {userEmail} · Class of 2028 · CS &amp; Biology
                </p>
              </div>
            </div>
          </div>

          {/* Enrolled Subjects */}
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-title-md text-light-on-surface">
              Enrolled subjects · Fall &apos;26
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {subjects.map((sub) => {
                const pct = Math.round((sub.attended / sub.total) * 100);
                const below = pct < 80;
                const chipClass = below
                  ? 'bg-light-error-container text-light-on-error-container'
                  : sub.tone === 'icy-blue'
                    ? 'bg-icy-blue text-light-on-tertiary-container'
                    : 'bg-pale-sky text-light-on-secondary-container';
                return (
                  <Link
                    key={sub.code}
                    href={`/subject-notes?subject=${encodeURIComponent(sub.code)}`}
                    className="p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-secondary flex items-center justify-between gap-3 transition-colors duration-100"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-label-sm text-light-secondary">
                        {sub.code}
                      </div>
                      <div className="font-title text-title-md text-light-on-surface truncate">
                        {sub.name}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-label-sm px-2 py-0.5 rounded-sm shrink-0 tabular-nums whitespace-nowrap ${chipClass}`}
                    >
                      {pct}% att.
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Study & Notification Preferences */}
          <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
            <h3 className="font-headline text-title-md text-light-on-surface">
              Workspace preferences
            </h3>
            <label className="flex items-center justify-between gap-4 p-3 rounded border border-light-outline-variant bg-light-surface cursor-pointer hover:bg-light-surface-container-low transition-colors">
              <div>
                <div className="font-label text-label-lg text-light-on-surface">
                  Attendance threshold alerts
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Warn when any class drops below 80% attendance.
                </div>
              </div>
              <input
                type="checkbox"
                checked={preferences.attendanceAlerts}
                onChange={(e) =>
                  updatePreferences({ attendanceAlerts: e.target.checked })
                }
                className="rounded-sm border-light-outline text-light-primary focus:ring-0"
              />
            </label>
            <label className="flex items-center justify-between gap-4 p-3 rounded border border-light-outline-variant bg-light-surface cursor-pointer hover:bg-light-surface-container-low transition-colors">
              <div>
                <div className="font-label text-label-lg text-light-on-surface">
                  New cohort note uploads
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Notify when classmates upload slides or notes to your
                  subjects.
                </div>
              </div>
              <input
                type="checkbox"
                checked={preferences.uploadNotifications}
                onChange={(e) =>
                  updatePreferences({ uploadNotifications: e.target.checked })
                }
                className="rounded-sm border-light-outline text-light-primary focus:ring-0"
              />
            </label>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
