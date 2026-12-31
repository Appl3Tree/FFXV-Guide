import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  Download,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { companionStore } from '../../lib/companionStorage';
import { MAX_IMPORT_BYTES } from '../../lib/storage';
import { ModalShell } from './ModalShell';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

function toFriendlyImportError(err: unknown): string {
  const raw = err instanceof Error ? err.message : '';
  const lower = raw.toLowerCase();

  if (lower.includes('sign-in changed')) {
    return 'Your account changed while this window was open. Reopen Backup & Restore and try again.';
  }
  if (lower.includes('empty')) {
    return 'No backup data was found. Choose a saved backup file or paste your backup text first.';
  }
  if (lower.includes('1 mb') || lower.includes('maximum allowed size')) {
    return 'That backup exceeds the 1 MB size limit. Please choose a valid backup exported from this guide.';
  }
  if (lower.includes('different guide')) {
    return 'That backup belongs to a different guide and cannot be restored here.';
  }
  if (lower.includes('unsupported') || lower.includes('version') || lower.includes('format')) {
    return 'This backup file is not recognized or uses an unsupported format.';
  }
  if (
    lower.includes('checklist') ||
    lower.includes('notes') ||
    lower.includes('disallowed') ||
    lower.includes('invalid') ||
    lower.includes('maximum of')
  ) {
    return 'This backup contains damaged or invalid entries and could not be restored.';
  }
  return 'Could not restore that backup. Please use an unmodified backup exported from this guide.';
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const { exportBackup, importBackup, resetProgress, getAuthGeneration } = useGuideProgress();

  const [pasteText, setPasteText] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const openedAuthGenRef = useRef<number>(0);
  const sessionRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    sessionRef.current += 1;
    if (open) {
      openedAuthGenRef.current = getAuthGeneration();
    }
    setPasteText('');
    setStatusMessage(null);
    setErrorMessage(null);
    setConfirmReset(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [open, getAuthGeneration]);

  const handleDownload = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const payload = exportBackup();
      const blob = new Blob([payload], { type: 'application/octet-stream' });
      const url = URL.createObjectURL(blob);
      const stamp = new Date().toISOString().slice(0, 10);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `ffxv-royal-journal-backup-${stamp}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      setStatusMessage('Backup file downloaded.');
    } catch {
      setErrorMessage('Could not create a backup file right now. Try copying backup text instead.');
    }
  };

  const handleCopy = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const payload = exportBackup();
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(payload);
      setStatusMessage('Backup text copied to your clipboard.');
    } catch {
      setErrorMessage('Could not copy automatically. Download a backup file instead.');
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorMessage(null);
    setStatusMessage(null);
    const activeSession = sessionRef.current;
    const authGen = openedAuthGenRef.current;

    if (file.size > MAX_IMPORT_BYTES) {
      setErrorMessage(
        'That backup exceeds the 1 MB size limit. Please choose a valid backup exported from this guide.',
      );
      return;
    }

    try {
      const text = await file.text();
      if (sessionRef.current !== activeSession) return;
      const summary = importBackup(text, authGen);
      setStatusMessage(
        `Restored ${summary.checkedCount} completed items and ${summary.notesCount} saved notes.`,
      );
    } catch (err) {
      if (sessionRef.current !== activeSession) return;
      setErrorMessage(toFriendlyImportError(err));
    }
  };

  const handlePasteRestore = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const summary = importBackup(pasteText, openedAuthGenRef.current);
      setPasteText('');
      setStatusMessage(
        `Restored ${summary.checkedCount} completed items and ${summary.notesCount} saved notes.`,
      );
    } catch (err) {
      setErrorMessage(toFriendlyImportError(err));
    }
  };

  const handleConfirmReset = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      resetProgress(openedAuthGenRef.current);
      companionStore.resetRouteChecks();
      setConfirmReset(false);
      setStatusMessage('All checklist progress, bookmarks, and notes have been cleared.');
    } catch (err) {
      setConfirmReset(false);
      setErrorMessage(toFriendlyImportError(err));
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Backup & Restore Progress"
      subtitle="Save or load a backup file of your guide progress. Playstyle settings and local pickup checks stay on this device."
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-5">
        {errorMessage && (
          <div role="alert" className="callout-crimson flex items-start gap-2.5 p-3 text-sm">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{errorMessage}</p>
          </div>
        )}

        {statusMessage && (
          <div role="status" className="callout-astral flex items-start gap-2.5 p-3 text-sm">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-astral-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{statusMessage}</p>
          </div>
        )}

        {/* Export Section */}
        <section className="space-y-2.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <h3 className="font-hud text-sm font-bold uppercase tracking-wider text-[var(--accent-gold-strong)]">
            Save Backup File
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Saves all completed steps, Royal Arms, postgame dungeons, notes, platform setting, and
            reviewed cutoffs.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownload}
              className="xv-regal-cta xv-touch-target inline-flex items-center gap-2 px-4 py-2 text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Save Backup File</span>
            </button>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="xv-btn-ghost xv-touch-target inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium"
            >
              <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Backup Text</span>
            </button>
          </div>
        </section>

        {/* Restore Section */}
        <section className="space-y-3 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <h3 className="font-hud text-sm font-bold uppercase tracking-wider text-[var(--accent-astral-strong)]">
            Load Backup File
          </h3>
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,text/plain"
              onChange={(e) => void handleFileChange(e)}
              className="peer sr-only"
              id="backup-file-upload"
            />
            <label
              htmlFor="backup-file-upload"
              className="xv-btn-ghost xv-touch-target inline-flex cursor-pointer items-center gap-2 px-3.5 py-2 text-sm font-medium peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-gold)]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Choose Backup File</span>
            </label>
          </div>

          <div className="space-y-2 pt-1">
            <label
              htmlFor="backup-paste-input"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              Or paste previously copied backup text:
            </label>
            <textarea
              id="backup-paste-input"
              rows={3}
              maxLength={MAX_IMPORT_BYTES}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder="Paste exported backup text here…"
              className="xv-control w-full resize-y px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePasteRestore}
                disabled={pasteText.trim().length === 0}
                className="xv-btn-active xv-touch-target px-3.5 py-2 text-xs font-semibold uppercase tracking-wider disabled:opacity-50"
              >
                Restore Pasted Backup
              </button>
              {pasteText.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPasteText('')}
                  className="xv-btn-ghost xv-touch-target px-3 py-2 text-xs font-medium"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Reset Section */}
        <section className="rounded-[3px] border border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-hud text-sm font-bold uppercase tracking-wider text-[var(--accent-crimson-strong)]">
                Reset All Progress
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Clears every checked item, note, bookmark, and reviewed cutoff in this journal.
              </p>
            </div>
            {!confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="xv-btn-ghost xv-touch-target inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[var(--accent-crimson-strong)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset All Progress</span>
              </button>
            )}
          </div>

          {confirmReset && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--accent-crimson)] pt-3">
              <p className="w-full text-xs font-semibold text-[var(--text-primary)]">
                Are you sure? Export a backup first if you might want this playthrough back.
              </p>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="xv-touch-target rounded-[3px] border border-[var(--accent-crimson)] bg-[var(--accent-crimson)] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-crimson-ink)]"
              >
                Confirm Full Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="xv-btn-ghost xv-touch-target px-3.5 py-2 text-xs font-medium"
              >
                Cancel
              </button>
            </div>
          )}
        </section>
      </div>
    </ModalShell>
  );
}

export default BackupModal;
