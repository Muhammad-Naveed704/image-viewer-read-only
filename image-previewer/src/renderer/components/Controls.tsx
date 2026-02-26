/**
 * Navigation, Open Folder, and fullscreen controls.
 * Preview-only: no delete, rename, or edit buttons.
 */

export interface ControlsProps {
  onPrevious: () => void;
  onNext: () => void;
  onToggleFullscreen: () => void;
  onOpenFolder: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
  isFullscreen: boolean;
  currentIndex: number;
  total: number;
}

export function Controls({
  onPrevious,
  onNext,
  onToggleFullscreen,
  onOpenFolder,
  hasPrevious,
  hasNext,
  isFullscreen,
  currentIndex,
  total,
}: ControlsProps) {
  return (
    <div className="controls">
      <button
        type="button"
        className="controls__btn controls__btn--folder"
        onClick={onOpenFolder}
        title="Open folder"
        aria-label="Open folder with images"
      >
        Open Folder
      </button>

      <button
        type="button"
        className="controls__btn controls__btn--nav"
        onClick={onPrevious}
        disabled={!hasPrevious}
        title="Previous (←)"
        aria-label="Previous image"
      >
        ‹
      </button>

      <span className="controls__counter" aria-live="polite">
        {total > 0 ? `${currentIndex + 1} / ${total}` : '—'}
      </span>

      <button
        type="button"
        className="controls__btn controls__btn--nav"
        onClick={onNext}
        disabled={!hasNext}
        title="Next (→)"
        aria-label="Next image"
      >
        ›
      </button>

      <button
        type="button"
        className="controls__btn controls__btn--fullscreen"
        onClick={onToggleFullscreen}
        title={isFullscreen ? 'Exit fullscreen (Esc)' : 'Fullscreen (Enter)'}
        aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
      >
        {isFullscreen ? '✕' : '⛶'}
      </button>
    </div>
  );
}
