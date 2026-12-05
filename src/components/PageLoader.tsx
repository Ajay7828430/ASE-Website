import { useEffect, useState } from 'react';
import { Code2 } from 'lucide-react';

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentProgress = 0;
    let pageLoaded = document.readyState === 'complete';
    let hideTimer: number | undefined;

    // Advance the displayed number in small steps, holding at 90% if resources are still loading.
    const progressTimer = window.setInterval(() => {
      const nextLimit = pageLoaded ? 100 : 90;
      const step = currentProgress < 90 ? 4 : 1;
      currentProgress = Math.min(nextLimit, currentProgress + step);
      setProgress(currentProgress);

      if (currentProgress === 100) {
        window.clearInterval(progressTimer);
        hideTimer = window.setTimeout(onComplete, 350);
      }
    }, 35);

    const handleLoad = () => { pageLoaded = true; };
    if (!pageLoaded) window.addEventListener('load', handleLoad, { once: true });

    return () => {
      window.clearInterval(progressTimer);
      window.removeEventListener('load', handleLoad);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, [onComplete]);

  return (
    <div className="page-loader">
      <div className="page-loader-content">
        <div className="page-loader-logo" aria-hidden="true">
          <Code2 className="h-7 w-7 text-white" />
        </div>
        <p className="page-loader-title">ASE Club</p>
        <p className="page-loader-caption">Preparing your experience</p>

        <div
          className="page-loader-track"
          role="progressbar"
          aria-label="Page loading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div className="page-loader-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="page-loader-percent">{progress}%</p>
      </div>
    </div>
  );
}
