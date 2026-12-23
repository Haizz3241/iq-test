import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: readonly string[];
  readonly userChoice: Promise<{ readonly outcome: 'accepted' | 'dismissed'; readonly platform: string }>;
  prompt: () => Promise<void>;
}

function isStandaloneDisplay(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const media = typeof window.matchMedia === 'function' ? window.matchMedia('(display-mode: standalone)') : null;
    const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    return Boolean(media?.matches) || iosStandalone;
  } catch {
    return false;
  }
}

export type InstallOutcome = 'accepted' | 'dismissed' | 'unavailable';

export interface InstallPromptState {
  readonly canPrompt: boolean;
  readonly isInstalled: boolean;
  readonly promptInstall: () => Promise<InstallOutcome>;
}

/**
 * Captures Chromium's `beforeinstallprompt` event so the Download panel can
 * trigger the native install prompt at a moment chosen by the user. On iOS
 * and other browsers without the event, `canPrompt` stays false and the modal
 * shows manual "Add to Home Screen" instructions instead.
 */
export function useInstallPrompt(): InstallPromptState {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => isStandaloneDisplay());

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event): void => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };
    const handleInstalled = (): void => {
      setDeferredPrompt(null);
      setIsInstalled(true);
    };

    let media: MediaQueryList | null = null;
    const handleDisplayChange = (): void => {
      if (media?.matches) setIsInstalled(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleInstalled);
    try {
      media = typeof window.matchMedia === 'function' ? window.matchMedia('(display-mode: standalone)') : null;
      if (media?.addEventListener) {
        media.addEventListener('change', handleDisplayChange);
      } else if (media && typeof media.addListener === 'function') {
        media.addListener(handleDisplayChange);
      }
    } catch {
      media = null;
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleInstalled);
      if (media?.removeEventListener) {
        media.removeEventListener('change', handleDisplayChange);
      } else if (media && typeof media.removeListener === 'function') {
        media.removeListener(handleDisplayChange);
      }
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<InstallOutcome> => {
    if (!deferredPrompt) return 'unavailable';
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      return choice.outcome;
    } catch {
      setDeferredPrompt(null);
      return 'dismissed';
    }
  }, [deferredPrompt]);

  return { canPrompt: deferredPrompt !== null, isInstalled, promptInstall };
}

export type DevicePlatform = 'ios' | 'android' | 'desktop' | 'other';

export function detectDevicePlatform(
  userAgent: string,
  maxTouchPoints: number = 0,
  platform: string = '',
): DevicePlatform {
  const ua = userAgent.toLowerCase();
  const plat = platform.toLowerCase();
  const isIpadDesktopUa = plat.includes('mac') && maxTouchPoints > 1;
  if (/iphone|ipad|ipod/.test(ua) || isIpadDesktopUa) return 'ios';
  if (/android/.test(ua)) return 'android';
  if (/windows|macintosh|mac os x|linux|cros/.test(ua) || /win|mac|linux/.test(plat)) return 'desktop';
  return 'other';
}

export function currentDevicePlatform(): DevicePlatform {
  if (typeof navigator === 'undefined') return 'other';
  return detectDevicePlatform(navigator.userAgent, navigator.maxTouchPoints ?? 0, navigator.platform ?? '');
}
