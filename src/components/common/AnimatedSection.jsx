import { useRef } from 'react';
import { useInView } from '../../hooks/useInView';

const revealStyles = {
  up: 'motion-safe:data-[visible=true]:animate-reveal-up',
  small: 'motion-safe:data-[visible=true]:animate-reveal-small',
  left: 'motion-safe:data-[visible=true]:animate-reveal-left',
  right: 'motion-safe:data-[visible=true]:animate-reveal-right',
};

const staggerTimes = {
  70: '[--reveal-interval:70ms] [--reveal-start:0ms]',
  100: '[--reveal-interval:100ms] [--reveal-start:100ms]',
  120: '[--reveal-interval:120ms] [--reveal-start:100ms]',
  150: '[--reveal-interval:150ms] [--reveal-start:100ms]',
};

const staggerChildren = `
  motion-safe:data-[visible=false]:[&>*]:opacity-0
  motion-safe:data-[visible=true]:[&>*]:animate-reveal-up
  motion-safe:data-[visible=true]:[&>*]:[animation-delay:calc(var(--reveal-start)_+_var(--reveal-order,0)_*_var(--reveal-interval))]
  [&>:nth-child(2)]:[--reveal-order:1] [&>:nth-child(3)]:[--reveal-order:2]
  [&>:nth-child(4)]:[--reveal-order:3] [&>:nth-child(5)]:[--reveal-order:4]
  [&>:nth-child(6)]:[--reveal-order:5] [&>:nth-child(7)]:[--reveal-order:6]
  [&>:nth-child(8)]:[--reveal-order:7] [&>:nth-child(9)]:[--reveal-order:8]
`;

export default function AnimatedSection({
  as: Element = 'section',
  className = '',
  children,
  direction = 'up',
  stagger,
  margin = '-60px',
  amount = 0,
}) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin, amount });
  const motion = stagger
    ? `${staggerChildren} ${staggerTimes[stagger]}`
    : `motion-safe:data-[visible=false]:opacity-0 ${revealStyles[direction]}`;

  return (
    <Element ref={ref} data-visible={visible} className={`${motion} ${className}`}>
      {children}
    </Element>
  );
}
