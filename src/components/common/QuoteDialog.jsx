import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';
import QuoteSolarIntro from './QuoteSolarIntro';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export default function QuoteDialog({ onClose }) {
  const dialogRef = useRef(null);
  const headingRef = useRef(null);
  const [showForm, setShowForm] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches
  );

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia(reducedMotionQuery);
    function revealWithReducedMotion() {
      if (preference.matches) setShowForm(true);
    }
    revealWithReducedMotion();
    preference.addEventListener('change', revealWithReducedMotion);
    return () => preference.removeEventListener('change', revealWithReducedMotion);
  }, []);

  useEffect(() => {
    if (showForm) headingRef.current?.focus({ preventScroll: true });
  }, [showForm]);

  return (
    <dialog
      ref={dialogRef}
      id="quote-dialog"
      aria-labelledby="quote-dialog-title"
      onClose={onClose}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-[640px] overflow-y-auto overscroll-contain bg-transparent p-0 text-heading backdrop:bg-[#2b151c]/25 backdrop:backdrop-blur-[4px]"
    >
      <div className={showForm
        ? 'relative mx-auto max-w-[570px] rounded-2xl border border-white/80 bg-white/65 p-5 shadow-[inset_0_1px_0_#ffffffaa] backdrop-blur-xl motion-safe:animate-reveal-scale sm:p-6'
        : 'relative py-3'}>
        <button
          className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-white/75 bg-white/60 text-heading hover:bg-white hover:text-primary-deep"
          type="button"
          onClick={() => dialogRef.current.close()}
          aria-label="Close quote form"
        >
          <X size={19} aria-hidden="true" />
        </button>
        <h2
          ref={headingRef}
          id="quote-dialog-title"
          tabIndex={-1}
          className={showForm ? 'mb-4 pr-10 text-2xl font-extrabold tracking-tight focus:outline-none' : 'sr-only'}
        >
          Request a Quote
        </h2>
        {showForm ? <EnquiryForm /> : <QuoteSolarIntro onComplete={() => setShowForm(true)} />}
      </div>
    </dialog>
  );
}
