import type { AdsterraBannerUnit } from "@/lib/adsterra-config";

declare global {
  interface Window {
    atOptions?: {
      key: string;
      format: "iframe";
      height: number;
      width: number;
      params: Record<string, unknown>;
    };
  }
}

let bannerQueue: Promise<void> = Promise.resolve();

/**
 * Serializes Adsterra synchronous banner script loading so multiple banners
 * on the same page (e.g. 728x90 + 300x250 + 160x600) never overwrite each
 * other's global `window.atOptions` before their invoke script executes.
 */
export function enqueueAdsterraBanner(
  container: HTMLElement,
  unit: AdsterraBannerUnit,
  signal: AbortSignal
): Promise<boolean> {
  let resolveResult!: (ok: boolean) => void;
  const resultPromise = new Promise<boolean>((resolve) => {
    resolveResult = resolve;
  });

  bannerQueue = bannerQueue
    .catch(() => undefined)
    .then(
      () =>
        new Promise<void>((releaseQueue) => {
          if (signal.aborted || !container.isConnected) {
            resolveResult(false);
            releaseQueue();
            return;
          }

          // Clear previous DOM nodes cleanly before injecting the official Adsterra script
          container.innerHTML = "";

          // Set global atOptions synchronously right before appending the banner script
          window.atOptions = {
            key: unit.key,
            format: "iframe",
            height: unit.height,
            width: unit.width,
            params: {},
          };

          const script = document.createElement("script");
          script.type = "text/javascript";
          script.setAttribute("data-cfasync", "false");
          script.src = unit.scriptUrl;

          let settled = false;
          const finish = (ok: boolean) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            resolveResult(ok);
            // Small micro-yield so Adsterra's synchronous iframe injection reads atOptions cleanly
            setTimeout(releaseQueue, 60);
          };

          const timer = setTimeout(() => finish(true), 4000);

          script.onload = () => finish(true);
          script.onerror = () => finish(false);

          signal.addEventListener(
            "abort",
            () => {
              finish(false);
            },
            { once: true }
          );

          container.appendChild(script);
        })
    );

  return resultPromise;
}
