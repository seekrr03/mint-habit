"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";

export function PwaThemeManager() {
  const { theme, resolvedTheme } = useTheme();

  useEffect(() => {
    const activeTheme = theme === "system" ? resolvedTheme : theme;
    if (!activeTheme) return;
    
    // Mobile Browsers cache tabs intensely to save battery.
    // Instead of gently modifying attributes, we must violently destroy and recreate the tags.
    const obsoleteNodes = document.querySelectorAll('link[rel="manifest"], link[rel="apple-touch-icon"], link[rel="icon"], link[rel="shortcut icon"]');
    obsoleteNodes.forEach(node => node.remove());

    const ts = Date.now();

    const manifestLink = document.createElement('link');
    manifestLink.setAttribute('rel', 'manifest');
    manifestLink.setAttribute('href', `/api/manifest/${activeTheme}?v=${ts}`);
    document.head.appendChild(manifestLink);

    const appleIcon = document.createElement('link');
    appleIcon.setAttribute('rel', 'apple-touch-icon');
    appleIcon.setAttribute('href', `/api/icon/${activeTheme}/180?v=${ts}`);
    document.head.appendChild(appleIcon);

    const favicon = document.createElement('link');
    favicon.setAttribute('rel', 'icon');
    favicon.setAttribute('type', 'image/svg+xml');
    favicon.setAttribute('href', `/api/icon/${activeTheme}/64?v=${ts}`);
    document.head.appendChild(favicon);
    
  }, [theme, resolvedTheme]);

  // Block Desktop Browsers from downloading the PWA
  useEffect(() => {
    const handleInstallPrompt = (e: Event) => {
      // If the user's primary pointer is a fine-cursor (mouse), it is a desktop.
      const isDesktopContext = matchMedia('(pointer: fine)').matches; 
      
      if (isDesktopContext) {
        // Prevent the "Add to Home Screen" Chrome minibar on Windows/Mac
        e.preventDefault(); 
      }
    };

    window.addEventListener('beforeinstallprompt', handleInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
  }, []);

  return null;
}
