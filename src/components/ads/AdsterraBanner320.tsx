'use client';

import { ADSTERRA_BANNER_KEY, isAdsterraDisabled } from '@/lib/adsterra';
import AdSlotFrame from '@/components/ads/AdSlotFrame';
import { useInViewOnce } from '@/components/ads/use-in-view-once';

const BANNER_SRC_DOC = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; background: transparent; }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${ADSTERRA_BANNER_KEY}',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/${ADSTERRA_BANNER_KEY}"></script>
  </body>
</html>`;

export default function AdsterraBanner320() {
  const { ref, inView } = useInViewOnce<HTMLElement>('200px');

  if (isAdsterraDisabled()) {
    return null;
  }

  return (
    <AdSlotFrame slotRef={ref} minHeightClass="min-h-[60px]">
      {inView ? (
        <iframe
          title="Advertisement"
          srcDoc={BANNER_SRC_DOC}
          width={320}
          height={50}
          className="h-[50px] w-[320px] max-w-full border-0"
        />
      ) : null}
    </AdSlotFrame>
  );
}
