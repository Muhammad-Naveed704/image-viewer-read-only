/**
 * Root application component.
 * Coordinates local folder selection, image list, navigation, fullscreen, zoom, and keyboard.
 * Preview-only: no delete, rename, or edit anywhere.
 */

import { useState, useCallback, useEffect } from 'react';
import { ImageViewer, useImageViewerZoom } from './components/ImageViewer';
import { ThumbnailStrip } from './components/ThumbnailStrip';
import { Controls } from './components/Controls';
import { ZoomBar } from './components/ZoomBar';
import { ImageInfo } from './components/ImageInfo';
import type { LocalImageItem } from './types/images';
import './styles/main.css';

function getElectronAPI(): ElectronAPI | undefined {
  return typeof window !== 'undefined' ? window.electronAPI : undefined;
}

export default function App() {
  const [images, setImages] = useState<LocalImageItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number } | null>(null);
  const { scale, setScale, zoomIn, zoomOut, resetZoom } = useImageViewerZoom();

  const api = getElectronAPI();
  const currentImage: LocalImageItem | null = images.length > 0 ? images[currentIndex] ?? null : null;
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1 && images.length > 0;

  const goPrevious = useCallback(() => {
    if (hasPrevious) {
      setCurrentIndex((i) => i - 1);
      setImageDimensions(null);
    }
  }, [hasPrevious]);

  const goNext = useCallback(() => {
    if (hasNext) {
      setCurrentIndex((i) => i + 1);
      setImageDimensions(null);
    }
  }, [hasNext]);

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((f) => !f);
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }, []);

  /** Open Folder dialog and load images (main process; read-only) */
  const handleOpenFolder = useCallback(async () => {
    if (!api?.openFolder) return;
    const result = await api.openFolder();
    if (result.canceled || result.images.length === 0) {
      if (!result.canceled) setImages([]);
      return;
    }
    setImages(result.images);
    setCurrentIndex(0);
    setImageDimensions(null);
  }, [api]);

  /** When app was opened via "Open with" an image, load that folder and show that image */
  useEffect(() => {
    if (!api?.getInitialOpenFolder) return;
    api.getInitialOpenFolder().then((data :any) => {
      if (data?.images?.length) {
        setImages(data.images);
        setCurrentIndex(Math.min(data.initialIndex, data.images.length - 1));
        setImageDimensions(null);
      }
    });
  }, [api]);

  /** Report dimensions when main image loads (for info bar) */
  const handleImageLoad = useCallback((width: number, height: number) => {
    setImageDimensions({ width, height });
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen?.();
        }
        return;
      }
      if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        toggleFullscreen();
        return;
      }
      if (e.key === 'ArrowLeft') {
        goPrevious();
        return;
      }
      if (e.key === 'ArrowRight') {
        goNext();
        return;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrevious, goNext, toggleFullscreen]);

  /** No folder opened: show Open Folder prompt */
  if (images.length === 0 && api) {
    return (
      <div className="app app--empty">
        <div className="app__empty">
          <p>Select a folder to view images</p>
          <p className="app__empty-hint">Supports .jpg, .png, .webp</p>
          <button type="button" className="app__open-folder" onClick={handleOpenFolder}>
            Open Folder
          </button>
        </div>
      </div>
    );
  }

  /** Not in Electron (e.g. plain browser) */
  if (!api) {
    return (
      <div className="app app--error">
        <div className="app__error">
          <p>This app runs in Electron. Use the desktop build.</p>
        </div>
      </div>
    );
  }

  const currentWithDimensions: LocalImageItem | null = currentImage
    ? {
        ...currentImage,
        width: imageDimensions?.width ?? currentImage.width,
        height: imageDimensions?.height ?? currentImage.height,
      }
    : null;

  return (
    <div className={`app ${isFullscreen ? 'app--fullscreen' : ''}`}>
      <header className="app__header">
        <ZoomBar scale={scale} onZoomIn={zoomIn} onZoomOut={zoomOut} onReset={resetZoom} />
        <Controls
          onPrevious={goPrevious}
          onNext={goNext}
          onToggleFullscreen={toggleFullscreen}
          onOpenFolder={handleOpenFolder}
          hasPrevious={hasPrevious}
          hasNext={hasNext}
          isFullscreen={isFullscreen}
          currentIndex={currentIndex}
          total={images.length}
        />
      </header>

      <main className="app__main">
        <ImageViewer
          image={currentImage}
          scale={scale}
          setScale={setScale}
          onLoad={handleImageLoad}
        />
      </main>

      <footer className="app__footer">
        <ImageInfo image={currentWithDimensions} />
      </footer>

      {images.length > 0 && (
        <aside className="app__thumbnails">
          <ThumbnailStrip
            images={images}
            currentIndex={currentIndex}
            onSelect={(index) => {
              setCurrentIndex(index);
              setImageDimensions(null);
            }}
          />
        </aside>
      )}
    </div>
  );
}
