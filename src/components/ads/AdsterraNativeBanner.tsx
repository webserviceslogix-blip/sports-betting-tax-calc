'use client';

import { useEffect, useRef } from 'react';
import {
  ADSTERRA_NATIVE_CONTAINER_ID,
  ADSTERRA_NATIVE_KEY,
  isAdsterraDisabled,
} from '@/lib/adsterra';
import AdSlotFrame from '@/components/ads/AdSlotFrame';
import { useInViewOnce } from '@/components/ads/use-in-view-once';

const NATIVE_SCRIPT_SRC = `https://bauval.org/21/${ADSTERRA_NATIVE_KEY}`;
const NATIVE_SCRIPT_ATTR = 'data-adsterra-native';

export default function AdsterraNativeBanner() {
  const { ref, inView } = useInViewOnce<HTMLElement>('200px');
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!inView || isAdsterraDisabled()) return;

    const host = hostRef.current;
    if (!host) return;

    const existing = host.querySelector(
      `script[${NATIVE_SCRIPT_ATTR}="${ADSTERRA_NATIVE_KEY}"]`
    );
    if (existing) return;

    const container = host.querySelector<HTMLDivElement>(
      `#${ADSTERRA_NATIVE_CONTAINER_ID}`
    );
    if (!container) return;

    const script = document.createElement('script');
    script.src = NATIVE_SCRIPT_SRC;
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute(NATIVE_SCRIPT_ATTR, ADSTERRA_NATIVE_KEY);
    host.insertBefore(script, container);

    return () => {
      script.remove();
      container.replaceChildren();
    };
  }, [inView]);

  if (isAdsterraDisabled()) {
    return null;
  }

  return (
    <AdSlotFrame slotRef={ref} minHeightClass="min-h-[120px]">
      <div ref={hostRef} className="flex w-full max-w-4xl justify-center">
        {inView ? <div id={ADSTERRA_NATIVE_CONTAINER_ID} className="w-full" /> : null}
      </div>
    </AdSlotFrame>
  );
}
