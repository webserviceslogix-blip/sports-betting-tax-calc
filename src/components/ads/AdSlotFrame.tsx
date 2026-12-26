'use client';

import type { ReactNode, Ref } from 'react';

interface AdSlotFrameProps {
  children: ReactNode;
  minHeightClass: string;
  slotRef: Ref<HTMLElement>;
}

export default function AdSlotFrame({
  children,
  minHeightClass,
  slotRef,
}: AdSlotFrameProps) {
  return (
    <aside
      ref={slotRef}
      className="my-8 flex w-full flex-col items-center"
      aria-label="Advertisement"
    >
      <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-gray-400">
        Advertisement
      </p>
      <div
        className={`flex w-full items-center justify-center ${minHeightClass}`}
      >
        {children}
      </div>
    </aside>
  );
}
