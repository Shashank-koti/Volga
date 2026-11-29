import { useRef } from 'react';
import { useInView } from '../../hooks/useInView';

export default function SunlitMedia({ children, className = '' }) {
  const media = useRef(null);
  const sunlit = useInView(media, { once: true, amount: 0.24 });

  return (
    <div ref={media} className={`
      relative isolate overflow-hidden [&>img]:block [&>img]:w-full [&>img]:h-full [&>img]:object-cover
      motion-safe:after:content-[''] motion-safe:after:absolute motion-safe:after:[inset:-18%_auto_-18%_-55%]
      motion-safe:after:w-[49%] motion-safe:after:z-[1] motion-safe:after:pointer-events-none
      motion-safe:after:[background:radial-gradient(ellipse_at_54%_29%,#fffbd9a8,transparent_29%),linear-gradient(90deg,transparent_9%,#fbd2824d_43%,#fff8e899_54%,#fbd2821a_72%,transparent_94%)]
      motion-safe:after:mix-blend-screen motion-safe:after:opacity-[0] motion-safe:after:[transform:skewX(-18deg)]
      motion-safe:[&[data-sunlit='true']::after]:animate-sunlight-beam
      motion-safe:[&[data-sunlit='true']+.service-card-copy]:animate-service-copy-in
      motion-safe:with-backdrop:before:content-[''] motion-safe:with-backdrop:before:absolute
      motion-safe:with-backdrop:before:[inset:0] motion-safe:with-backdrop:before:z-[1]
      motion-safe:with-backdrop:before:pointer-events-none motion-safe:with-backdrop:before:bg-[#19151008]
      motion-safe:with-backdrop:before:[-webkit-backdrop-filter:grayscale(.94)]
      motion-safe:with-backdrop:before:[backdrop-filter:grayscale(.94)]
      motion-safe:with-backdrop:before:[clip-path:polygon(-13%_0,100%_0,100%_100%,-35%_100%)]
      motion-safe:with-backdrop:[&[data-sunlit='true']::before]:animate-sunlight-mask
      motion-safe:without-backdrop:[&[data-sunlit='false']>:is(img,video)]:[filter:grayscale(.94)]
      motion-safe:without-backdrop:[&[data-sunlit='true']>:is(img,video)]:animate-sunlight-fade ${className}
    `} data-sunlit={sunlit}>
      {children}
    </div>
  );
}
