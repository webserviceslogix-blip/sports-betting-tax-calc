/** Kill switch: set NEXT_PUBLIC_DISABLE_ADSTERRA=true to hide every Adsterra unit. */
export function isAdsterraDisabled(): boolean {
  return process.env.NEXT_PUBLIC_DISABLE_ADSTERRA === 'true';
}

export const ADSTERRA_BANNER_KEY = '9041f1bf40dd47528c1a83c0a43f4ba2';
export const ADSTERRA_NATIVE_KEY = '798948548bf36cf0a4cc24af8109250a';
export const ADSTERRA_NATIVE_CONTAINER_ID = `container-${ADSTERRA_NATIVE_KEY}`;
