"use client";
import { useEffect, useRef, useState } from "react";
import { Download, X } from "lucide-react";

interface InstallEvent extends Event {
  prompt(): Promise<void>;
}

export function Install() {
  const [prompt, setPrompt] = useState<InstallEvent>();
  const [installed, setInstalled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production")
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    const ready = (e: Event) => {
      e.preventDefault();
      setPrompt(e as InstallEvent);
    };
    const done = () => setInstalled(true);
    if (matchMedia("(display-mode: standalone)").matches) done();
    window.addEventListener("beforeinstallprompt", ready);
    window.addEventListener("appinstalled", done);
    return () => {
      window.removeEventListener("beforeinstallprompt", ready);
      window.removeEventListener("appinstalled", done);
    };
  }, []);
  if (installed) return null;
  return (
    <>
      <button
        className="install"
        onClick={async () => {
          if (!prompt) return dialog.current?.showModal();
          setPrompt(undefined);
          await prompt.prompt();
        }}
      >
        <Download size={16} />
        Install app
      </button>
      <dialog ref={dialog} aria-labelledby="install-title">
        <button onClick={() => dialog.current?.close()} aria-label="Close">
          <X />
        </button>
        <h3 id="install-title">Install Skovento</h3>
        <p>
          On iPhone, open this site in Safari, tap Share, then Add to Home
          Screen.
        </p>
        <p>
          On Android, open the Chrome menu and choose Add to Home screen or
          Install app.
        </p>
        <p>Installation requires HTTPS or localhost and a supported browser.</p>
      </dialog>
    </>
  );
}
