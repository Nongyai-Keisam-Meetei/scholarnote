'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Bold,
  CloudUpload,
  Code,
  Copy,
  FileText,
  Italic,
  List,
  ListOrdered,
  Paperclip,
  Send,
  Sigma,
  Terminal,
  Type,
  Underline,
  X,
} from 'lucide-react';
import { AppShell } from './AppShell';
import { useScholar } from './ScholarProvider';
import type { SubjectCode } from '@/lib/scholar-data';

interface LatexBlock {
  id: string;
  source: string;
  renderedPreview: string;
  showSource: boolean;
}

interface CodeBlock {
  id: string;
  language: string;
  code: string;
}

interface Attachment {
  id: string;
  name: string;
  size: string;
  kind: 'file' | 'pdf' | 'attached';
}

const LATEX_SYMBOLS = [
  { label: '∫', snippet: '\\int_{a}^{b}' },
  { label: 'Σ', snippet: '\\sum_{n=0}^{\\infty}' },
  { label: 'a/b', snippet: '\\frac{a}{b}' },
  { label: '∂', snippet: '\\partial' },
  { label: '∇', snippet: '\\nabla' },
  { label: 'ω', snippet: '\\omega' },
  { label: '∞', snippet: '\\infty' },
  { label: 'ℝ', snippet: '\\mathbb{R}' },
];

export function NoteEditorView() {
  const router = useRouter();
  const { subjects, addResource, showToast } = useScholar();
  const proseRef = useRef<HTMLDivElement>(null);

  const [subject, setSubject] = useState<SubjectCode>('MA1102');
  const [noteCategory, setNoteCategory] = useState('Class Notes');
  const [title, setTitle] = useState(
    'Week 10: Fourier Transforms & Discrete FFT in Python'
  );

  const [latexBlocks, setLatexBlocks] = useState<LatexBlock[]>([
    {
      id: 'lx-1',
      source:
        '\\mathcal{F}\\{f(t)\\} = \\int_{-\\infty}^{\\infty} f(t)\\,e^{-i\\omega t}\\,dt',
      renderedPreview: 'F(ω) = ∫₋∞^∞ f(t) · e^(−iωt) dt',
      showSource: true,
    },
  ]);
  const [activeLatexId, setActiveLatexId] = useState<string>('lx-1');

  const [codeBlocks, setCodeBlocks] = useState<CodeBlock[]>([
    {
      id: 'cb-1',
      language: 'Python',
      code: `import numpy as np

fs = 1000  # Sampling frequency (Hz)
t = np.linspace(0, 1, fs, endpoint=False)
signal = np.sin(2 * np.pi * 50 * t) + 0.5 * np.sin(2 * np.pi * 120 * t)
spectrum = np.abs(np.fft.rfft(signal))`,
    },
  ]);

  const [attachments, setAttachments] = useState<Attachment[]>([
    { id: 'att-1', name: 'fft_spectrum_plot.png', size: '420 KB', kind: 'file' },
    {
      id: 'att-2',
      name: 'ma1102_fourier_table.pdf',
      size: '1.1 MB',
      kind: 'pdf',
    },
  ]);

  const execFormat = (cmd: string, value?: string) => {
    proseRef.current?.focus();
    document.execCommand(cmd, false, value);
  };

  const appendLatex = (snippet: string) => {
    setLatexBlocks((prev) =>
      prev.map((block) =>
        block.id === activeLatexId
          ? { ...block, source: `${block.source} ${snippet}`.trim() }
          : block
      )
    );
    showToast(`Inserted ${snippet}`);
  };

  const insertLatexBlock = () => {
    const id = `lx-${Date.now()}`;
    setLatexBlocks((prev) => [
      ...prev,
      {
        id,
        source: '\\sum_{n=0}^{N-1} x_n e^{-i 2\\pi k n / N}',
        renderedPreview: 'X[k] = Σ xₙ · e^(−i 2πkn / N)',
        showSource: true,
      },
    ]);
    setActiveLatexId(id);
    showToast('Added LaTeX block');
  };

  const insertCodeBlock = () => {
    setCodeBlocks((prev) => [
      ...prev,
      {
        id: `cb-${Date.now()}`,
        language: 'Python',
        code: '# Write code here\nprint("Scholar Notes")',
      },
    ]);
    showToast('Added code block');
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard fallback ignored
    }
    showToast('Code copied to clipboard');
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel =
      sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
    setAttachments((prev) => [
      ...prev,
      {
        id: `att-${Date.now()}`,
        name: file.name,
        size: sizeLabel,
        kind: 'attached',
      },
    ]);
    showToast(`Attached ${file.name}`);
    e.target.value = '';
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem(
        'scholar_notes_editor_draft',
        JSON.stringify({
          subject,
          noteCategory,
          title,
          prose: proseRef.current?.innerText || '',
          latexBlocks,
          codeBlocks,
        })
      );
    } catch {
      // Ignore storage errors
    }
    showToast('Draft saved locally');
  };

  const handlePublish = () => {
    const plainBody =
      proseRef.current?.innerText.trim() ||
      'Rich text class notes published from Scholar Notes Studio.';
    addResource({
      subject,
      category: 'notes',
      title: title.trim() || `${subject} Class Notes`,
      body: plainBody,
      formula: latexBlocks[0]?.source,
      codeSnippet: codeBlocks[0]?.code,
      codeLanguage: codeBlocks[0]?.language,
    });
    showToast(`Published & uploaded note to ${subject}!`);
    router.push(`/subject-notes?subject=${encodeURIComponent(subject)}`);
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
                Rich Text Studio
              </span>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                Markdown · Code · LaTeX Math
              </span>
            </div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Write &amp; Upload Class Notes
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
          >
            Save draft
          </button>
          <button
            type="button"
            onClick={handlePublish}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-secondary text-light-on-secondary hover:opacity-90 transition-opacity duration-100 whitespace-nowrap"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-lg">
              Publish &amp; Upload
            </span>
          </button>
        </div>
      </header>

      {/* Editor Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left / Center: Rich Text + Code + LaTeX Document */}
        <section
          aria-label="Note editor canvas"
          className="lg:col-span-8 flex flex-col gap-4"
        >
          {/* Subject & Title Metadata Card */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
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
                <span className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                  Category
                </span>
                <select
                  value={noteCategory}
                  onChange={(e) => setNoteCategory(e.target.value)}
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none"
                >
                  <option value="Class Notes">Class Notes (Cohort)</option>
                  <option value="Lab Writeup">Lab Writeup &amp; Code</option>
                  <option value="Formula Sheet">Exam Formula Sheet</option>
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                Note title
              </span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface font-headline text-title-lg text-light-on-surface px-3 py-2 focus:border-light-secondary focus:outline-none"
              />
            </label>
          </div>

          {/* Rich Text Formatting Toolbar + Editor Surface */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col">
            {/* Toolbar */}
            <div
              role="toolbar"
              aria-label="Formatting controls"
              className="bg-light-surface-container-low border-b border-light-outline-variant px-3 py-2 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => execFormat('bold')}
                  title="Bold"
                  aria-label="Bold"
                  className="w-8 h-8 rounded hover:bg-light-surface-container text-light-on-surface flex items-center justify-center transition-colors"
                >
                  <Bold className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('italic')}
                  title="Italic"
                  aria-label="Italic"
                  className="w-8 h-8 rounded hover:bg-light-surface-container text-light-on-surface flex items-center justify-center transition-colors"
                >
                  <Italic className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('underline')}
                  title="Underline"
                  aria-label="Underline"
                  className="w-8 h-8 rounded hover:bg-light-surface-container text-light-on-surface flex items-center justify-center transition-colors"
                >
                  <Underline className="w-4 h-4" aria-hidden="true" />
                </button>
                <span
                  className="w-px h-5 bg-light-outline-variant mx-1"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => execFormat('formatBlock', 'H2')}
                  title="Section heading"
                  aria-label="Section heading"
                  className="w-8 h-8 rounded hover:bg-light-surface-container text-light-on-surface flex items-center justify-center transition-colors"
                >
                  <Type className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('insertUnorderedList')}
                  title="Bullet list"
                  aria-label="Bullet list"
                  className="w-8 h-8 rounded hover:bg-light-surface-container text-light-on-surface flex items-center justify-center transition-colors"
                >
                  <List className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('insertOrderedList')}
                  title="Numbered list"
                  aria-label="Numbered list"
                  className="w-8 h-8 rounded hover:bg-light-surface-container text-light-on-surface flex items-center justify-center transition-colors"
                >
                  <ListOrdered className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={insertLatexBlock}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-pale-sky text-light-on-secondary-container font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <Sigma className="w-4 h-4" aria-hidden="true" />
                  <span>+ LaTeX</span>
                </button>
                <button
                  type="button"
                  onClick={insertCodeBlock}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-icy-blue text-light-on-tertiary-container font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <Code className="w-4 h-4" aria-hidden="true" />
                  <span>+ Code</span>
                </button>
              </div>
            </div>

            {/* Document Body */}
            <div className="p-6 flex flex-col gap-5">
              {/* Editable Prose */}
              <div
                ref={proseRef}
                contentEditable
                suppressContentEditableWarning
                aria-label="Class notes content"
                className="outline-none font-body text-body-md text-light-on-surface leading-relaxed flex flex-col gap-3 min-h-[120px] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
              >
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  1. Continuous-Time Fourier Transform
                </h2>
                <p>
                  Unlike the Laplace transform (which uses a complex variable{' '}
                  <strong>s = σ + iω</strong> to handle unstable or growing
                  signals), the Fourier transform evaluates frequency response
                  along the imaginary axis for absolutely integrable signals.
                </p>
              </div>

              {/* LaTeX Math Blocks */}
              <div className="flex flex-col gap-3">
                {latexBlocks.map((block, index) => (
                  <div
                    key={block.id}
                    onClick={() => setActiveLatexId(block.id)}
                    className={`border rounded bg-light-surface-container-low p-4 flex flex-col gap-3 transition-colors ${
                      activeLatexId === block.id
                        ? 'border-light-secondary'
                        : 'border-light-outline-variant'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Sigma
                          className="w-4 h-4 text-light-secondary"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-label-sm text-light-secondary uppercase tracking-wider">
                          LaTeX Equation Block
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLatexBlocks((prev) =>
                              prev.map((b) =>
                                b.id === block.id
                                  ? { ...b, showSource: !b.showSource }
                                  : b
                              )
                            );
                          }}
                          className="font-mono text-label-sm text-light-on-surface-variant hover:text-light-on-surface"
                        >
                          {block.showSource ? 'Hide source' : 'Toggle source'}
                        </button>
                        {index > 0 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLatexBlocks((prev) =>
                                prev.filter((b) => b.id !== block.id)
                              );
                            }}
                            className="font-mono text-label-sm text-light-error hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded px-4 py-4 text-center font-mono text-title-md text-light-on-surface overflow-x-auto">
                      {index === 0 ? (
                        <>
                          F(ω) = ∫<sub>−∞</sub>
                          <sup>∞</sup> f(t) · e<sup>−iωt</sup> dt
                        </>
                      ) : (
                        block.renderedPreview
                      )}
                    </div>
                    {block.showSource && (
                      <input
                        type="text"
                        aria-label="LaTeX source"
                        value={block.source}
                        onFocus={() => setActiveLatexId(block.id)}
                        onChange={(e) =>
                          setLatexBlocks((prev) =>
                            prev.map((b) =>
                              b.id === block.id
                                ? { ...b, source: e.target.value }
                                : b
                            )
                          )
                        }
                        className="w-full rounded border border-light-outline-variant bg-light-surface font-mono text-mono-md text-light-on-surface-variant px-3 py-1.5 focus:border-light-secondary focus:outline-none"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Code Blocks */}
              <div className="flex flex-col gap-3">
                {codeBlocks.map((block, index) => (
                  <div
                    key={block.id}
                    className="border border-light-outline-variant rounded overflow-hidden"
                  >
                    <div className="bg-light-surface-container-low border-b border-light-outline-variant px-4 py-2 flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <Terminal
                          className="w-4 h-4 text-light-secondary"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-label-sm text-light-on-surface">
                          Code Snippet
                        </span>
                        <select
                          aria-label="Code language"
                          value={block.language}
                          onChange={(e) =>
                            setCodeBlocks((prev) =>
                              prev.map((b) =>
                                b.id === block.id
                                  ? { ...b, language: e.target.value }
                                  : b
                              )
                            )
                          }
                          className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-mono text-label-sm text-light-on-surface py-0.5 px-2 focus:border-light-secondary focus:outline-none"
                        >
                          <option>Python</option>
                          <option>MATLAB</option>
                          <option>C / C++</option>
                          <option>Verilog</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleCopyCode(block.code)}
                          className="inline-flex items-center gap-1 font-mono text-label-sm text-light-on-surface-variant hover:text-light-on-surface"
                        >
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </button>
                        {index > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              setCodeBlocks((prev) =>
                                prev.filter((b) => b.id !== block.id)
                              )
                            }
                            className="font-mono text-label-sm text-light-error hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                    <textarea
                      aria-label="Code editor"
                      rows={index === 0 ? 6 : 4}
                      value={block.code}
                      onChange={(e) =>
                        setCodeBlocks((prev) =>
                          prev.map((b) =>
                            b.id === block.id
                              ? { ...b, code: e.target.value }
                              : b
                          )
                        )
                      }
                      className="w-full border-0 bg-light-inverse-surface text-light-inverse-on-surface font-mono text-mono-md p-4 focus:outline-none resize-y block"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Right Sidebar: LaTeX Quick Palette & File Upload */}
        <aside
          aria-label="LaTeX tools and attachments"
          className="lg:col-span-4 flex flex-col gap-4"
        >
          {/* LaTeX Quick Symbols */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-md text-light-on-surface">
                LaTeX Quick Insert
              </h2>
              <span className="font-mono text-label-sm text-light-secondary">
                TeX
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Tap a symbol or template to append it to your active equation
              block.
            </p>
            <div className="grid grid-cols-4 gap-2">
              {LATEX_SYMBOLS.map((sym) => (
                <button
                  key={sym.snippet}
                  type="button"
                  onClick={() => appendLatex(sym.snippet)}
                  className="py-2 rounded border border-light-outline-variant bg-light-surface-container-low hover:bg-pale-sky/50 font-mono text-label-md text-light-on-surface transition-colors"
                >
                  {sym.label}
                </button>
              ))}
            </div>
          </div>

          {/* Upload & Attachments */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Attachments &amp; Upload
              </h2>
              <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                {attachments.length}{' '}
                {attachments.length === 1 ? 'file' : 'files'}
              </span>
            </div>

            <label className="border border-dashed border-light-outline rounded p-5 text-center bg-light-surface-container-low hover:bg-pale-sky/40 transition-colors cursor-pointer flex flex-col items-center gap-1.5">
              <CloudUpload
                className="w-6 h-6 text-light-secondary"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface">
                Drag or upload files here
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Attach PDFs, diagrams, or .py / .c files
              </span>
              <input
                type="file"
                className="hidden"
                onChange={handleFileAttach}
              />
            </label>

            <div className="flex flex-col gap-2">
              {attachments.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded border border-light-outline-variant bg-light-surface"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {att.kind === 'attached' ? (
                      <Paperclip
                        className="w-4 h-4 text-light-secondary shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <FileText
                        className="w-4 h-4 text-light-secondary shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="font-label text-label-md text-light-on-surface truncate">
                        {att.name}
                      </div>
                      <div className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                        {att.size}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setAttachments((prev) =>
                        prev.filter((item) => item.id !== att.id)
                      )
                    }
                    aria-label={`Remove ${att.name}`}
                    className="text-light-on-surface-variant hover:text-light-error transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
