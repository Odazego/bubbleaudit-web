import Image from 'next/image';

import { cn } from '@/lib/utils';

type LockupSize = 'sm' | 'md' | 'lg';

const SIZE: Record<LockupSize, { className: string; width: number; height: number; src: string; alt: string }> = {
  sm: {
    className: 'h-7',
    width: 140,
    height: 28,
    src: '/logo-lockup-notagline.svg',
    alt: 'BubbleAudit',
  },
  md: {
    className: 'h-9',
    width: 135,
    height: 36,
    src: '/logo-lockup.svg',
    alt: 'BubbleAudit — See what’s inside your Bubble app',
  },
  lg: {
    className: 'h-12',
    width: 180,
    height: 48,
    src: '/logo-lockup.svg',
    alt: 'BubbleAudit — See what’s inside your Bubble app',
  },
};

interface LogoLockupProps {
  size?: LockupSize;
  className?: string;
  priority?: boolean;
}

export function LogoLockup({ size = 'md', className, priority }: LogoLockupProps) {
  const spec = SIZE[size];
  return (
    <Image
      src={spec.src}
      alt={spec.alt}
      width={spec.width}
      height={spec.height}
      priority={priority ?? size === 'lg'}
      draggable={false}
      className={cn('w-auto select-none', spec.className, className)}
    />
  );
}
