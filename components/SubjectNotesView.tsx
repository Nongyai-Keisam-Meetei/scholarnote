'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Download,
  ExternalLink,
  FilePenLine,
  FileUp,
  Search,
  Trash2,
} from 'lucide-react';
import { AppShell } from './AppShell';
import { useScholar } from './ScholarProvider';
import { SubjectIcon } from './SubjectIcon';
import { UploadMaterialModal } from './UploadMaterialModal';
import {
  ResourceCategory,
  ResourceItem,
  SubjectCode,
  triggerFileDownload,
} from '@/lib/scholar-data';

type CategoryFilter = 'all' | ResourceCategory;

export function SubjectNotesView() {
  const searchParams = useSearchParams();
  const {
    subjects,
    resources,
    deleteResource,
    getSubjectFileCount,
    openSearch,
    showToast,
  } = useScholar();

  const paramSubject = searchParams.get('subject');
  const validParamSubject =
    paramSubject && subjects.some((s) => s.code === paramSubject)
      ? (paramSubject as SubjectCode)
      : null;

  const [prevParam, setPrevParam] = useState<string | null>(paramSubject);
  const [activeSubject, setActiveSubject] = useState<SubjectCode>(
    validParamSubject || 'MA1102'
  );
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('res-ma-1');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<ResourceItem | null>(null);

  if (paramSubject !== prevParam) {
    setPrevParam(paramSubject);
    if (validParamSubject) {
      setActiveSubject(validParamSubject);
      setActiveCategory('all');
    }
  }

  const filteredResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((item) => {
      const subMatch = item.subject === activeSubject;
      const catMatch =
        activeCategory === 'all' || item.category === activeCategory;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.badgeLabel.toLowerCase().includes(q);
      return subMatch && catMatch && textMatch;
    });
  }, [resources, activeSubject, activeCategory, query]);

  const previewItem = useMemo(() => {
    const exact = resources.find((r) => r.id === selectedId);
    if (exact && exact.subject === activeSubject) return exact;
    return filteredResources[0] || resources.find((r) => r.subject === activeSubject) || null;
  }, [resources, selectedId, activeSubject, filteredResources]);

  const categoryTabs: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'notes', label: 'Class Notes' },
    { key: 'slides', label: 'Lecture Slides' },
    { key: 'books', label: 'Reference Books' },
    { key: 'misc', label: 'Miscellaneous' },
  ];

  const badgeStyle = (tone: ResourceItem['badgeTone']) => {
    switch (tone) {
      case 'secondary':
        return 'bg-light-secondary-container text-light-on-secondary-container';
      case 'slides':
        return 'bg-light-surface-container text-light-tertiary';
      case 'youtube':
        return 'bg-light-error-container text-light-on-error-container';
      case 'website':
        return 'bg-icy-blue text-light-on-tertiary-container';
      default:
        return 'bg-light-surface-container text-light-on-surface-variant';
    }
  };

  const handleDownload = (item: ResourceItem) => {
    const parts = [
      item.title,
      item.previewMeta,
      '',
      item.previewBody,
      item.formula ? `\nFormula:\n${item.formula}` : '',
      item.codeSnippet
        ? `\nCode (${item.codeLanguage || 'Python'}):\n${item.codeSnippet}`
        : '',
      item.externalUrl ? `\nReference URL: ${item.externalUrl}` : '',
      "\nExported from Scholar Notes (Fall '26)",
    ];
    triggerFileDownload(item.fileName, parts.filter(Boolean).join('\n'));
    showToast(`Downloading ${item.fileName}...`);
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    deleteResource(pendingDelete.id);
    setPendingDelete(null);
  };

  return (
    <AppShell activeNav="subject-notes">
      {/* Page Header & Unified Search */}
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-light-outline-variant pb-6">
        <div className="flex flex-col gap-1 shrink-0">
          <p className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
            Open Cohort Repository · Anyone Can Upload
          </p>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Subject Notes &amp; PDF Library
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

        <div className="flex items-center gap-2.5 shrink-0 min-w-0">
          <Link
            href="/note-editor"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap shrink-0"
          >
            <FilePenLine
              className="w-[18px] h-[18px] text-light-secondary"
              aria-hidden="true"
            />
            <span className="font-label text-label-lg whitespace-nowrap">
              Write note
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-secondary text-light-on-secondary hover:opacity-90 transition-opacity duration-100 whitespace-nowrap shrink-0"
          >
            <FileUp className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="font-label text-label-lg whitespace-nowrap">
              Upload material
            </span>
          </button>
        </div>
      </header>

      {/* Split-Pane Subject Browser (Uniform 3-Pane Desktop Height) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch lg:h-[calc(100vh-14.5rem)] lg:min-h-[600px]">
        {/* Pane 1: Subject List */}
        <section
          aria-label="Subjects"
          className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col gap-2 h-full min-h-0"
        >
          <div className="px-2 pb-2 border-b border-light-outline-variant flex items-center justify-between shrink-0">
            <h2 className="font-headline text-title-md text-light-on-surface">
              Subjects
            </h2>
            <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
              {subjects.length} courses
            </span>
          </div>
          <div className="flex flex-col gap-1 flex-1 overflow-y-auto min-h-0 pr-0.5">
            {subjects.map((sub, idx) => {
              const isActive = sub.code === activeSubject;
              const iconBg = isActive
                ? 'bg-light-secondary text-light-on-secondary'
                : idx % 2 === 1
                  ? 'bg-icy-blue/60 text-light-on-tertiary-container'
                  : 'bg-pale-sky/80 text-light-on-secondary-container';
              return (
                <button
                  key={sub.code}
                  type="button"
                  onClick={() => {
                    setActiveSubject(sub.code);
                    setActiveCategory('all');
                    setQuery('');
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded flex items-center justify-between gap-2 shrink-0 transition-colors duration-100 ${
                    isActive
                      ? 'bg-light-secondary-container text-light-secondary'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${iconBg}`}
                    >
                      <SubjectIcon name={sub.icon} className="w-[18px] h-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`font-mono text-label-sm ${
                          isActive
                            ? 'text-light-secondary'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {sub.code}
                      </div>
                      <div className="font-title text-title-md truncate text-light-on-surface">
                        {sub.name}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-label-sm tabular-nums shrink-0 ${
                      isActive
                        ? 'text-light-secondary'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {getSubjectFileCount(sub.code)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Pane 2: Subject Materials List */}
        <section
          aria-label="Subject materials"
          className="lg:col-span-5 flex flex-col gap-4 h-full min-h-0"
        >
          {/* Search + Tabs */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col gap-4 shrink-0">
            <div className="relative">
              <Search
                className="w-[18px] h-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search class notes, slides, or reference PDFs..."
                className="w-full pl-9 pr-3 py-2 rounded border border-light-outline-variant bg-light-surface text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
              />
            </div>

            <div
              role="tablist"
              aria-label="Material category"
              className="flex items-center gap-4 border-b border-light-outline-variant overflow-x-auto"
            >
              {categoryTabs.map((tab) => {
                const selected = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(tab.key)}
                    className={`pb-2.5 border-b-2 whitespace-nowrap shrink-0 transition-colors duration-100 ${
                      selected
                        ? 'border-light-secondary text-light-secondary'
                        : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span className="font-label text-label-md">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Resource Cards (Uniform Fixed Height) */}
          {filteredResources.length > 0 ? (
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto min-h-0 pr-0.5">
              {filteredResources.map((item) => {
                const isSelected = previewItem?.id === item.id;
                const isMisc = item.category === 'misc';
                return (
                  <article
                    key={item.id}
                    className={`h-[140px] shrink-0 bg-light-surface-container-lowest border rounded p-4 flex flex-col justify-between gap-2 transition-colors duration-100 ${
                      isSelected
                        ? 'border-light-secondary'
                        : 'border-light-outline-variant'
                    }`}
                  >
                    <header className="flex items-start justify-between gap-3 min-w-0">
                      <div className="flex flex-col gap-1 min-w-0 flex-1">
                        <h3 className="font-title text-title-md text-light-on-surface line-clamp-2 leading-snug">
                          {item.title}
                        </h3>
                        <p className="font-mono text-body-sm text-light-on-surface-variant truncate">
                          {item.meta}
                        </p>
                      </div>
                      <span
                        className={`font-mono text-label-sm px-2 py-0.5 rounded-sm shrink-0 whitespace-nowrap ${badgeStyle(
                          item.badgeTone
                        )}`}
                      >
                        {item.badgeLabel}
                      </span>
                    </header>
                    <footer className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant shrink-0">
                      <span className="font-mono text-label-sm text-light-on-surface-variant truncate">
                        {item.updatedLabel}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`px-3 py-1 rounded text-label-md font-label whitespace-nowrap transition-colors ${
                            isSelected && !isMisc
                              ? 'bg-light-secondary text-light-on-secondary'
                              : 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                          }`}
                        >
                          {isMisc ? 'Preview' : 'View'}
                        </button>
                        {isMisc ? (
                          <button
                            type="button"
                            onClick={() =>
                              showToast(
                                item.badgeTone === 'youtube'
                                  ? `Opening ${item.title} playlist...`
                                  : `Opening ${item.externalUrl || 'study website'}...`
                              )
                            }
                            className={`px-3 py-1 rounded text-label-md font-label whitespace-nowrap transition-colors ${
                              item.badgeTone === 'youtube'
                                ? 'bg-light-secondary text-light-on-secondary hover:opacity-90'
                                : 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                            }`}
                          >
                            {item.badgeTone === 'youtube'
                              ? 'Watch'
                              : 'Open link'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleDownload(item)}
                            className="px-3 py-1 rounded border border-light-outline-variant text-label-md font-label text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap transition-colors"
                          >
                            Download
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setPendingDelete(item)}
                          aria-label={`Delete ${item.title}`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant text-light-error hover:bg-light-error-container transition-colors duration-100 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </footer>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="flex-1 bg-light-surface-container-lowest border border-light-outline-variant rounded p-8 text-center flex flex-col items-center justify-center gap-3">
              <p className="font-title text-title-md text-light-on-surface">
                No matching files in {activeSubject}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Try switching categories or upload a new document to share with
                your cohort.
              </p>
              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="px-4 py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-90"
              >
                Upload material
              </button>
            </div>
          )}
        </section>

        {/* Pane 3: Inline Document Previewer */}
        <section
          aria-label="Document preview"
          className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 flex flex-col gap-4 h-full min-h-0"
        >
          {previewItem ? (
            <>
              <div className="flex items-start justify-between gap-3 border-b border-light-outline-variant pb-4 shrink-0">
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-mono text-label-sm text-light-secondary">
                    Document Preview
                  </span>
                  <h2 className="font-headline text-title-lg text-light-on-surface line-clamp-2">
                    {previewItem.title}
                  </h2>
                  <p className="font-mono text-label-sm text-light-on-surface-variant truncate">
                    {previewItem.previewMeta}
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto min-h-0 bg-light-surface-container-low border border-light-outline-variant rounded p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-2 shrink-0">
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    {previewItem.pageLabel || 'Page 1 of 6'}
                  </span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    Public Cohort View
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                  {previewItem.previewBody}
                </p>
                {previewItem.formula && (
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-3 font-mono text-label-sm text-light-on-surface-variant overflow-x-auto">
                    {previewItem.formula}
                  </div>
                )}
                {previewItem.codeSnippet && (
                  <pre className="bg-light-inverse-surface text-light-inverse-on-surface rounded p-3 font-mono text-label-sm overflow-x-auto whitespace-pre-wrap">
                    {previewItem.codeSnippet}
                  </pre>
                )}
                {previewItem.hasFullPdf && (
                  <div className="mt-auto pt-2">
                    <Link
                      href="/pdf-viewer"
                      className="inline-flex items-center gap-1.5 font-label text-label-md text-light-secondary hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Open interactive 6-page PDF viewer</span>
                    </Link>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 pt-2 shrink-0">
                {previewItem.hasFullPdf && (
                  <Link
                    href="/pdf-viewer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span className="font-label text-label-lg">
                      Open Full Viewer
                    </span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => handleDownload(previewItem)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-secondary text-light-on-secondary hover:opacity-90 transition-opacity duration-100 whitespace-nowrap"
                >
                  <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span className="font-label text-label-lg">Download PDF</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center font-body text-body-md text-light-on-surface-variant">
              Select a document from the list to preview its contents.
            </div>
          )}
        </section>
      </div>

      {/* Upload File Modal */}
      <UploadMaterialModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        defaultSubject={activeSubject}
        heading="Upload file to subject"
        onUploaded={(sub, newId) => {
          setActiveSubject(sub);
          setActiveCategory('all');
          setSelectedId(newId);
        }}
      />

      {/* Delete Confirmation Modal */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPendingDelete(null);
          }}
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded w-full max-w-md p-6 flex flex-col gap-5 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded bg-light-error-container text-light-on-error-container flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h2
                  id="delete-modal-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Delete file?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Are you sure you want to delete{' '}
                  <span className="font-medium text-light-on-surface">
                    {pendingDelete.title}
                  </span>
                  ? Everyone in the subject will lose access to it.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2 border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="px-4 py-2 rounded border border-light-outline-variant text-label-lg font-label text-light-on-surface hover:bg-light-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 rounded bg-light-error text-light-on-error text-label-lg font-label hover:opacity-90"
              >
                Delete file
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
