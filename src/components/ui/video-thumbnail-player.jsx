import * as React from 'react';
import { Play, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const VideoPlayer = React.forwardRef(
  ({ className, thumbnailUrl, videoUrl, title, duration, ...props }, ref) => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    React.useEffect(() => {
      const handleEsc = (e) => {
        if (e.key === 'Escape') setIsModalOpen(false);
      };
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    React.useEffect(() => {
      document.body.style.overflow = isModalOpen ? 'hidden' : 'auto';
    }, [isModalOpen]);

    return (
      <>
        <div
          ref={ref}
          className={cn(className)}
          onClick={() => setIsModalOpen(true)}
          onKeyDown={(e) => e.key === 'Enter' && setIsModalOpen(true)}
          tabIndex={0}
          role="button"
          aria-label={`Play video: ${title}`}
          {...props}
        >
          <img
            src={thumbnailUrl}
            alt={title}
            className="video-img"
          />

          {/* Play button — shown on hover via CSS (.video-item:hover .play-btn) */}
          <div className="play-btn-wrap">
            <div className="play-btn">
              <Play style={{ width: 28, height: 28, fill: 'currentColor' }} />
            </div>
          </div>

          {/* Meta overlay — duration top-right, title bottom-left */}
          <div className="video-meta">
            <div className="meta-top">
              {duration && <span className="duration">{duration}</span>}
            </div>
            <h3
              className="video-title"
              dangerouslySetInnerHTML={{ __html: title }}
            />
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0,0,0,0.88)',
              backdropFilter: 'blur(6px)',
            }}
            aria-modal="true"
            role="dialog"
          >
            <button
              onClick={(e) => { e.stopPropagation(); setIsModalOpen(false); }}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                background: 'rgba(255,255,255,0.1)',
                border: '2px solid rgba(255,255,255,0.3)',
                borderRadius: '50%',
                padding: 8,
                cursor: 'pointer',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.2s',
              }}
              aria-label="Close video player"
            >
              <X style={{ width: 24, height: 24 }} />
            </button>

            <div style={{ width: '100%', maxWidth: 896, aspectRatio: '16/9', padding: 16 }}>
              <iframe
                src={videoUrl}
                title={title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ width: '100%', height: '100%', borderRadius: 8 }}
              />
            </div>
          </div>
        )}
      </>
    );
  }
);

VideoPlayer.displayName = 'VideoPlayer';
export { VideoPlayer };
