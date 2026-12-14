import { useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        aria-label="Install GYAAN.exe app"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-display font-bold bg-[#C6F963] text-[#111618] border border-[#111618] hover:bg-[#E9E900] transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5" />
        <span className="hidden lg:inline">Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="Add GYAAN.exe to iOS Home Screen"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-display font-bold bg-[#C6F963] text-[#111618] border border-[#111618] hover:bg-[#E9E900] transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Add App</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-pwa-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#111618]/70 p-4"
          >
            <div className="w-full max-w-sm bg-[#FAF7F0] dark:bg-[#171A20] border-2 border-[#111618] dark:border-[#E9E900]/50 zine-shadow p-6 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <h3 id="ios-pwa-title" className="font-serif text-xl text-[#111618] dark:text-[#F6F3EB]">
                  Add GYAAN.exe to Home Screen
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="p-1 text-[#111618] dark:text-[#F6F3EB]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="text-sm space-y-2 text-[#373E45] dark:text-[#C5CBD2] list-decimal pl-5">
                <li>Tap the <strong>Share</strong> icon in Safari’s bottom toolbar.</li>
                <li>Scroll down and choose <strong>Add to Home Screen</strong>.</li>
                <li>Tap <strong>Add</strong> to launch GYAAN.exe like a native magazine.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 bg-[#111618] text-[#E9E900] text-xs font-display font-bold"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 bg-[#111618] text-[#E9E900] border-2 border-[#E9E900] px-3.5 py-2 text-xs font-mono shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5" />
      <span>Offline mode — cached essays remain readable</span>
    </div>
  );
}
