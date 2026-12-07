'use client';

import { useState } from 'react';
import { CloudUpload, X } from 'lucide-react';
import type { ResourceCategory, SubjectCode } from '@/lib/scholar-data';
import { useScholar } from './ScholarProvider';

interface UploadMaterialModalProps {
  open: boolean;
  onClose: () => void;
  defaultSubject?: SubjectCode;
  heading?: string;
  includeMisc?: boolean;
  onUploaded?: (subject: SubjectCode, resourceId: string) => void;
}

export function UploadMaterialModal({
  open,
  onClose,
  defaultSubject = 'MA1102',
  heading = 'Upload class material',
  includeMisc = true,
  onUploaded,
}: UploadMaterialModalProps) {
  const { subjects, addResource, showToast } = useScholar();
  const [subject, setSubject] = useState<SubjectCode>(defaultSubject);
  const [category, setCategory] = useState<ResourceCategory>('notes');
  const [title, setTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<string>('');

  if (!open) return null;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedTitle =
      title.trim() ||
      (selectedFile
        ? selectedFile.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ')
        : `${subject} Shared Study Notes`);

    const created = addResource({
      subject,
      category,
      title: resolvedTitle,
      fileName: selectedFile || undefined,
      body: `Uploaded by Maya Lin to ${subject}. Key definitions, lecture diagrams, and worked examples are shared with everyone in the Fall '26 cohort.`,
    });

    setTitle('');
    setSelectedFile('');
    onClose();
    showToast('Material uploaded and shared with everyone!');
    onUploaded?.(subject, created.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handlePublish}
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded w-full max-w-md p-6 flex flex-col gap-5 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <h2
            id="upload-modal-title"
            className="font-headline text-title-lg text-light-on-surface"
          >
            {heading}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Subject
            </span>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value as SubjectCode)}
              className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
            >
              {subjects.map((sub) => (
                <option key={sub.code} value={sub.code}>
                  {sub.code} · {sub.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Material type
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ResourceCategory)}
              className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
            >
              <option value="notes">Class Notes (Community)</option>
              <option value="slides">Lecture Slides (PDF)</option>
              <option value="books">Reference Book (PDF)</option>
              {includeMisc && (
                <option value="misc">
                  Miscellaneous (YouTube / Website Link)
                </option>
              )}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Document title (optional)
            </span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Week 10 Problem Set Solutions"
              className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-secondary focus:outline-none"
            />
          </label>

          <label className="border border-dashed border-light-outline rounded p-6 text-center bg-light-surface-container-low hover:bg-pale-sky/40 transition-colors cursor-pointer flex flex-col items-center gap-1.5">
            <CloudUpload
              className="w-7 h-7 text-light-secondary"
              aria-hidden="true"
            />
            <span className="font-label text-label-md text-light-on-surface">
              {selectedFile || 'Drag or upload files here'}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              PDF, slides, or Markdown notes · Visible to all classmates.
            </span>
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setSelectedFile(file.name);
                  showToast(`File selected: ${file.name}`);
                }
              }}
            />
          </label>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded border border-light-outline-variant text-label-lg font-label text-light-on-surface hover:bg-light-surface-container-low transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-light-secondary text-light-on-secondary text-label-lg font-label hover:opacity-90 transition-opacity"
          >
            Publish to subject
          </button>
        </div>
      </form>
    </div>
  );
}
