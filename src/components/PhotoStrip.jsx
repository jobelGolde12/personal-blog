import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

const tilts = ['rotate-2', '-rotate-2', 'rotate-1', '-rotate-1'];

export default function PhotoStrip({ photos, label, stamp = false }) {
  const listRef = useRef(null);

  const move = (direction) => {
    const list = listRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollBy({
      left: direction * list.clientWidth * 0.8,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="min-w-0">
      <ul ref={listRef} className="photo-strip" tabIndex={0} aria-label={label}>
        {photos.map((photo, i) => (
          <li
            key={photo.src}
            className={cn(
              'w-56 shrink-0 snap-start sm:w-64',
              stamp && ['stamp-frame bg-card p-1.5', tilts[i % tilts.length]],
            )}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              width="256"
              height="320"
              loading="lazy"
              decoding="async"
              className={cn('aspect-[4/5] w-full object-cover', !stamp && 'rounded-lg')}
            />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" className="btn btn-quiet" onClick={() => move(-1)} aria-label={`Previous: ${label}`}>
          <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => move(1)} aria-label={`Next: ${label}`}>
          <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}