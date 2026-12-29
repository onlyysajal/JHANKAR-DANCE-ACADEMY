'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  external?: boolean;
  strength?: number;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  type = 'button',
  disabled = false,
  external = false,
  strength = 0.24,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
        : 'transform 0.12s linear',
  };

  const sharedClasses = cn(
    'inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-wider uppercase text-xs sm:text-[13px] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] disabled:opacity-60 disabled:cursor-not-allowed',
    className
  );

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={style}
      className="inline-block will-change-transform"
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={sharedClasses}
            aria-label={ariaLabel}
          >
            {children}
          </a>
        ) : (
          <Link href={href} className={sharedClasses} onClick={onClick} aria-label={ariaLabel}>
            {children}
          </Link>
        )
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={sharedClasses}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </div>
  );
}
