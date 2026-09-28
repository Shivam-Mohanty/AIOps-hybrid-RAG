'use client';

import React, { useEffect, useRef } from 'react';

interface AsciiBackgroundProps {
  projectId?: string;
  opacity?: number;
  className?: string;
  showStarsOnMobile?: boolean;
}

declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized?: boolean;
      init?: () => void;
      destroy?: () => void;
      [key: string]: any;
    };
  }
}

const SCRIPT_ID = 'unicorn-studio-umd-script';
const DEFAULT_PROJECT_ID = 'OMzqyUv6M3kSnv0JeAtC';

export default function AsciiBackground({
  projectId = DEFAULT_PROJECT_ID,
  opacity = 1,
  className = '',
  showStarsOnMobile = true,
}: AsciiBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;

    const initUnicorn = () => {
      if (!isMounted) return;
      if (window.UnicornStudio) {
        try {
          if (!window.UnicornStudio.isInitialized) {
            window.UnicornStudio.init?.();
            window.UnicornStudio.isInitialized = true;
          } else {
            window.UnicornStudio.init?.();
          }
        } catch (err) {
          console.warn('[AsciiBackground] UnicornStudio initialization caught:', err);
        }
      }
    };

    // Check if script already exists to prevent duplicate script tags
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.type = 'text/javascript';
      script.src = 'https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js';
      script.async = true;
      script.onload = () => {
        initUnicorn();
      };
      document.head.appendChild(script);
    } else {
      // Script already loaded or in transit
      if (window.UnicornStudio) {
        initUnicorn();
      } else {
        script.addEventListener('load', initUnicorn, { once: true });
      }
    }

    // Scoped branding cleanup
    const cleanBranding = () => {
      if (!containerRef.current) return;
      const elements = containerRef.current.querySelectorAll('*');
      elements.forEach((el) => {
        const text = (el.textContent || '').toLowerCase();
        const title = (el.getAttribute('title') || '').toLowerCase();
        const href = (el.getAttribute('href') || '').toLowerCase();
        if (
          text.includes('made with') ||
          text.includes('unicorn') ||
          title.includes('made with') ||
          title.includes('unicorn') ||
          href.includes('unicorn.studio')
        ) {
          (el as HTMLElement).style.display = 'none';
          (el as HTMLElement).style.visibility = 'hidden';
          (el as HTMLElement).style.opacity = '0';
          (el as HTMLElement).style.pointerEvents = 'none';
          try {
            el.remove();
          } catch {}
        }
      });
    };

    cleanBranding();
    const interval = setInterval(cleanBranding, 100);
    const timeout = setTimeout(() => clearInterval(interval), 4000);

    return () => {
      isMounted = false;
      clearInterval(interval);
      clearTimeout(timeout);

      // Clean up WebGL contexts safely to prevent context leaks
      if (containerRef.current) {
        const canvases = containerRef.current.querySelectorAll('canvas');
        canvases.forEach((canvas) => {
          try {
            const gl =
              canvas.getContext('webgl2') ||
              canvas.getContext('webgl') ||
              (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
            if (gl) {
              const loseContextExt = gl.getExtension('WEBGL_lose_context');
              loseContextExt?.loseContext();
            }
          } catch (e) {
            // Ignore context cleanup errors
          }
        });
      }

      if (typeof window !== 'undefined' && window.UnicornStudio?.destroy) {
        try {
          window.UnicornStudio.destroy();
        } catch {}
      }
    };
  }, [projectId]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Desktop Unicorn WebGL Canvas Container */}
      <div className="absolute inset-0 w-full h-full hidden lg:block">
        <div
          data-us-project={projectId}
          style={{ width: '100%', height: '100%', minHeight: '100vh' }}
        />
      </div>

      {/* Mobile fallback starfield */}
      {showStarsOnMobile && (
        <div className="absolute inset-0 w-full h-full lg:hidden stars-bg" />
      )}
    </div>
  );
}
