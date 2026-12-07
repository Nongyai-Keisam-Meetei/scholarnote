'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  CalendarEvent,
  ChecklistItem,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_CHECKLIST,
  INITIAL_NOTICES,
  INITIAL_RECENT_FILES,
  INITIAL_RESOURCES,
  INITIAL_SCHEDULE,
  INITIAL_SUBJECTS,
  NoticeCategory,
  NoticeItem,
  RecentFile,
  ResourceCategory,
  ResourceItem,
  ScheduleSession,
  Subject,
  SubjectCode,
  UserPreferences,
  formatDecemberDayTitle,
} from '@/lib/scholar-data';

interface ScholarContextValue {
  // Auth
  signedIn: boolean;
  setSignedIn: (value: boolean) => void;
  userEmail: string;
  setUserEmail: (email: string) => void;

  // Data
  subjects: Subject[];
  schedule: ScheduleSession[];
  resources: ResourceItem[];
  recentFiles: RecentFile[];
  notices: NoticeItem[];
  calendarEvents: CalendarEvent[];
  checklist: ChecklistItem[];
  preferences: UserPreferences;

  // Actions
  toggleAttendance: (sessionId: string) => void;
  addResource: (input: {
    subject: SubjectCode;
    category: ResourceCategory;
    title: string;
    fileName?: string;
    body?: string;
    formula?: string;
    codeSnippet?: string;
    codeLanguage?: string;
    uploader?: string;
  }) => ResourceItem;
  deleteResource: (id: string) => void;
  addNotice: (input: {
    category: NoticeCategory;
    subject: SubjectCode;
    title: string;
    body: string;
  }) => void;
  pinNoticeToCalendar: (noticeId: string) => void;
  toggleNoticeRsvp: (noticeId: string) => void;
  addCalendarActivity: (input: {
    type: 'deadline' | 'activity' | 'exam';
    title: string;
    day: number;
  }) => void;
  toggleChecklistItem: (id: string) => void;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  getSubjectFileCount: (code: SubjectCode) => number;

  // Focus Timer (shared across routes)
  focusSeconds: number;
  focusRunning: boolean;
  focusStatus: 'Ready' | 'Focus' | 'Paused' | 'Done';
  toggleFocusTimer: () => void;
  resetFocusTimer: () => void;

  // Global Unified Search (Ctrl + K)
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  // Global Toast
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const ScholarContext = createContext<ScholarContextValue | null>(null);

const STORAGE_KEY = 'scholar_notes_workspace_v1';

export function ScholarProvider({ children }: { children: React.ReactNode }) {
  const [signedIn, setSignedInState] = useState(true);
  const [userEmail, setUserEmail] = useState('maya.lin@university.edu');
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [schedule, setSchedule] = useState<ScheduleSession[]>(INITIAL_SCHEDULE);
  const [resources, setResources] = useState<ResourceItem[]>(INITIAL_RESOURCES);
  const [recentFiles, setRecentFiles] =
    useState<RecentFile[]>(INITIAL_RECENT_FILES);
  const [notices, setNotices] = useState<NoticeItem[]>(INITIAL_NOTICES);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(
    INITIAL_CALENDAR_EVENTS
  );
  const [checklist, setChecklist] =
    useState<ChecklistItem[]>(INITIAL_CHECKLIST);
  const [preferences, setPreferences] = useState<UserPreferences>({
    attendanceAlerts: true,
    uploadNotifications: true,
  });

  // Hydration flag
  const [hydrated, setHydrated] = useState(false);

  // Focus Study Timer
  const [focusSeconds, setFocusSeconds] = useState(25 * 60);
  const [focusRunning, setFocusRunning] = useState(false);
  const [focusStatus, setFocusStatus] = useState<
    'Ready' | 'Focus' | 'Paused' | 'Done'
  >('Ready');

  // Unified search modal
  const [searchOpen, setSearchOpen] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  // Load persisted workspace state once on client after hydration
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.signedIn === 'boolean') setSignedInState(parsed.signedIn);
          if (typeof parsed.userEmail === 'string') setUserEmail(parsed.userEmail);
          if (Array.isArray(parsed.subjects)) setSubjects(parsed.subjects);
          if (Array.isArray(parsed.schedule)) setSchedule(parsed.schedule);
          if (Array.isArray(parsed.resources)) setResources(parsed.resources);
          if (Array.isArray(parsed.recentFiles)) setRecentFiles(parsed.recentFiles);
          if (Array.isArray(parsed.notices)) setNotices(parsed.notices);
          if (Array.isArray(parsed.calendarEvents))
            setCalendarEvents(parsed.calendarEvents);
          if (Array.isArray(parsed.checklist)) setChecklist(parsed.checklist);
          if (parsed.preferences) setPreferences(parsed.preferences);
        }
      } catch {
        // Ignore storage errors
      }
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Persist workspace state on updates
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          signedIn,
          userEmail,
          subjects,
          schedule,
          resources,
          recentFiles,
          notices,
          calendarEvents,
          checklist,
          preferences,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    hydrated,
    signedIn,
    userEmail,
    subjects,
    schedule,
    resources,
    recentFiles,
    notices,
    calendarEvents,
    checklist,
    preferences,
  ]);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus timer tick
  useEffect(() => {
    if (!focusRunning) return;
    const id = setInterval(() => {
      setFocusSeconds((prev) => {
        if (prev <= 1) {
          setFocusRunning(false);
          setFocusStatus('Done');
          showToast('25-minute study session complete!');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [focusRunning, showToast]);

  const setSignedIn = useCallback((value: boolean) => {
    setSignedInState(value);
  }, []);

  const toggleFocusTimer = useCallback(() => {
    setFocusRunning((prev) => {
      if (prev) {
        setFocusStatus('Paused');
        return false;
      }
      setFocusSeconds((sec) => (sec === 0 ? 25 * 60 : sec));
      setFocusStatus('Focus');
      return true;
    });
  }, []);

  const resetFocusTimer = useCallback(() => {
    setFocusRunning(false);
    setFocusSeconds(25 * 60);
    setFocusStatus('Ready');
  }, []);

  const toggleAttendance = useCallback(
    (sessionId: string) => {
      setSchedule((prev) =>
        prev.map((session) => {
          if (session.id !== sessionId) return session;
          const next = !session.attended;
          setSubjects((prevSubs) =>
            prevSubs.map((sub) => {
              if (sub.code !== session.subjectCode) return sub;
              const delta = next ? 1 : -1;
              return {
                ...sub,
                attended: Math.max(0, Math.min(sub.total, sub.attended + delta)),
              };
            })
          );
          if (next) {
            showToast(`Attendance recorded for ${session.subjectCode}`);
          } else {
            showToast(`Attendance unmarked for ${session.subjectCode}`);
          }
          return { ...session, attended: next };
        })
      );
    },
    [showToast]
  );

  const addResource = useCallback(
    (input: {
      subject: SubjectCode;
      category: ResourceCategory;
      title: string;
      fileName?: string;
      body?: string;
      formula?: string;
      codeSnippet?: string;
      codeLanguage?: string;
      uploader?: string;
    }): ResourceItem => {
      const uploader = input.uploader || 'Maya Lin';
      const badgeMap: Record<
        ResourceCategory,
        { label: string; tone: ResourceItem['badgeTone'] }
      > = {
        notes: { label: 'Class Notes', tone: 'secondary' },
        slides: { label: 'Lecture Slides', tone: 'slides' },
        books: { label: 'Reference PDF', tone: 'neutral' },
        misc: { label: 'Website', tone: 'website' },
      };
      const badge = badgeMap[input.category];
      const safeFile =
        input.fileName ||
        `${input.subject.replace(/\s+/g, '_')}_${input.title
          .replace(/[^a-zA-Z0-9]+/g, '_')
          .slice(0, 28)}.pdf`;

      const newItem: ResourceItem = {
        id: `res-${Date.now()}`,
        subject: input.subject,
        category: input.category,
        badgeLabel: badge.label,
        badgeTone: badge.tone,
        title: input.title,
        meta: `${input.subject} · Uploaded by ${uploader} · 1.2 MB`,
        updatedLabel: 'Updated just now',
        previewMeta: `${input.subject} · ${badge.label} · ${uploader}`,
        previewBody:
          input.body ||
          'Newly uploaded cohort material indexed for exam review and peer study.',
        formula: input.formula,
        codeSnippet: input.codeSnippet,
        codeLanguage: input.codeLanguage,
        pageLabel: 'Page 1 of 1',
        fileName: safeFile,
      };

      setResources((prev) => [newItem, ...prev]);
      setRecentFiles((prev) => [
        {
          id: `rf-${Date.now()}`,
          title: newItem.title,
          subject: newItem.subject,
          categoryLabel: badge.label,
          categoryTone:
            input.category === 'notes'
              ? 'secondary'
              : input.category === 'slides'
                ? 'slides'
                : 'neutral',
          opened: 'Just now',
          previewMeta: newItem.previewMeta,
          previewBody: newItem.previewBody,
          fileName: newItem.fileName,
        },
        ...prev.slice(0, 5),
      ]);

      return newItem;
    },
    []
  );

  const deleteResource = useCallback(
    (id: string) => {
      setResources((prev) => prev.filter((item) => item.id !== id));
      showToast('File deleted from subject repository');
    },
    [showToast]
  );

  const addNotice = useCallback(
    (input: {
      category: NoticeCategory;
      subject: SubjectCode;
      title: string;
      body: string;
    }) => {
      const labelMap: Record<NoticeCategory, string> = {
        exam: 'Final Exam',
        deadline: 'Deadline',
        dept: 'Departmental',
      };
      const newNotice: NoticeItem = {
        id: `not-${Date.now()}`,
        category: input.category,
        categoryLabel: labelMap[input.category],
        subject: input.subject,
        title: input.title,
        dateLabel: 'Dec 11 · 17:00',
        body: input.body,
        postedBy: 'Posted by Maya Lin · Just now',
        actionType: 'pin',
        calendarDay: 11,
        calendarChip: input.subject,
      };
      setNotices((prev) => [newNotice, ...prev]);
      showToast('Notice published to cohort board!');
    },
    [showToast]
  );

  const pinNoticeToCalendar = useCallback(
    (noticeId: string) => {
      const target = notices.find((n) => n.id === noticeId);
      if (!target) return;
      setNotices((prev) =>
        prev.map((n) =>
          n.id === noticeId ? { ...n, pinnedToCalendar: true } : n
        )
      );
      const day = target.calendarDay || 11;
      setCalendarEvents((prev) => {
        const exists = prev.some(
          (ev) => ev.day === day && ev.detail.includes(target.subject)
        );
        if (exists) return prev;
        return [
          ...prev,
          {
            id: `cal-pin-${Date.now()}`,
            day,
            title: formatDecemberDayTitle(day),
            chipLabel: target.calendarChip || target.subject,
            type: target.category === 'exam' ? 'exam' : 'deadline',
            detail: `${target.title} · ${target.dateLabel}`,
          },
        ];
      });
      showToast(`Added ${target.subject} notice to your Calendar`);
    },
    [notices, showToast]
  );

  const toggleNoticeRsvp = useCallback(
    (noticeId: string) => {
      setNotices((prev) =>
        prev.map((n) => {
          if (n.id !== noticeId) return n;
          const next = !n.rsvpSaved;
          showToast(
            next
              ? `RSVP confirmed for ${n.subject} Review`
              : `RSVP cancelled for ${n.subject} Review`
          );
          return { ...n, rsvpSaved: next };
        })
      );
    },
    [showToast]
  );

  const addCalendarActivity = useCallback(
    (input: {
      type: 'deadline' | 'activity' | 'exam';
      title: string;
      day: number;
    }) => {
      const safeDay = Math.max(1, Math.min(31, input.day));
      const newEvent: CalendarEvent = {
        id: `cal-${Date.now()}`,
        day: safeDay,
        title: formatDecemberDayTitle(safeDay),
        chipLabel: input.title.slice(0, 14),
        type: input.type,
        detail: input.title,
      };
      setCalendarEvents((prev) => [...prev, newEvent]);
      setChecklist((prev) => [
        {
          id: `chk-${Date.now()}`,
          day: safeDay,
          title: input.title,
          meta: `Dec ${safeDay} · ${
            input.type === 'exam'
              ? 'Exam'
              : input.type === 'deadline'
                ? 'Deadline'
                : 'Activity'
          }`,
          completed: false,
        },
        ...prev,
      ]);
      showToast('Added to your December calendar!');
    },
    [showToast]
  );

  const toggleChecklistItem = useCallback((id: string) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }, []);

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      setPreferences((prev) => ({ ...prev, ...patch }));
      showToast('Preferences saved');
    },
    [showToast]
  );

  const getSubjectFileCount = useCallback(
    (code: SubjectCode) => {
      const sub = subjects.find((s) => s.code === code);
      const liveCount = resources.filter((r) => r.subject === code).length;
      const baseDelta = sub ? Math.max(0, sub.baseFileCount - 1) : 0;
      return liveCount + baseDelta;
    },
    [subjects, resources]
  );

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const value = useMemo<ScholarContextValue>(
    () => ({
      signedIn,
      setSignedIn,
      userEmail,
      setUserEmail,
      subjects,
      schedule,
      resources,
      recentFiles,
      notices,
      calendarEvents,
      checklist,
      preferences,
      toggleAttendance,
      addResource,
      deleteResource,
      addNotice,
      pinNoticeToCalendar,
      toggleNoticeRsvp,
      addCalendarActivity,
      toggleChecklistItem,
      updatePreferences,
      getSubjectFileCount,
      focusSeconds,
      focusRunning,
      focusStatus,
      toggleFocusTimer,
      resetFocusTimer,
      searchOpen,
      openSearch,
      closeSearch,
      toastMessage,
      showToast,
    }),
    [
      signedIn,
      setSignedIn,
      userEmail,
      subjects,
      schedule,
      resources,
      recentFiles,
      notices,
      calendarEvents,
      checklist,
      preferences,
      toggleAttendance,
      addResource,
      deleteResource,
      addNotice,
      pinNoticeToCalendar,
      toggleNoticeRsvp,
      addCalendarActivity,
      toggleChecklistItem,
      updatePreferences,
      getSubjectFileCount,
      focusSeconds,
      focusRunning,
      focusStatus,
      toggleFocusTimer,
      resetFocusTimer,
      searchOpen,
      openSearch,
      closeSearch,
      toastMessage,
      showToast,
    ]
  );

  return (
    <ScholarContext.Provider value={value}>
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-light-inverse-surface text-light-inverse-on-surface px-4 py-2.5 rounded font-body text-body-sm shadow-md"
        >
          {toastMessage}
        </div>
      )}
    </ScholarContext.Provider>
  );
}

export function useScholar() {
  const ctx = useContext(ScholarContext);
  if (!ctx) {
    throw new Error('useScholar must be used within a ScholarProvider');
  }
  return ctx;
}
